import {
  Box,
  Button,
  CardBody,
  CardHeader,
  CardRoot,
  CardTitle,
  Center,
  Image,
  Input,
  Text,
  Link,
} from "@chakra-ui/react";
import { useState } from "react"; // Tambahkan ini untuk mengatur perpindahan form
import logo from "../assets/icons/logo.png";

const Login = () => {
  // State untuk menentukan apakah menampilkan form login atau daftar
  const [isLogin, setIsLogin] = useState(true);

  return (
    <Box
      backgroundColor="teal.600"
      width="100vw"
      height="100vh"
      display="flex"
      justifyContent="center"
      alignItems="center"
    >
      <CardRoot 
        borderRadius="20px" 
        backgroundColor="white" 
        color="black" 
        padding="40px" 
        width="400px" // Sedikit diperlebar agar nyaman
        boxShadow="lg"
      >
        <CardHeader>
          <CardTitle>
            <Center>
              <Image src={logo} width="80px" alt="Logo Inventory" />
            </Center>
            <Text textAlign="center" fontWeight="bold" fontSize="2xl" mt="4">
              {isLogin ? "My Inventory" : "Daftar Akun"}
            </Text>
          </CardTitle>
        </CardHeader>

        <CardBody display="flex" flexDirection="column" gap="15px" mt="2">
          {/* Form Pendaftaran (Hanya muncul jika isLogin = false) */}
          {!isLogin && (
            <Input 
              placeholder="Nama Lengkap" 
              variant="outline" 
              borderColor="gray.300"
              _placeholder={{ color: 'gray.400' }}
            />
          )}

          <Input 
            placeholder="Username" 
            variant="outline" 
            borderColor="gray.300"
            _placeholder={{ color: 'gray.400' }}
          />
          <Input 
            placeholder="Password" 
            type="password" 
            variant="outline" 
            borderColor="gray.300"
            _placeholder={{ color: 'gray.400' }}
          />

          <Button 
            backgroundColor="teal.700" 
            color="white" 
            borderRadius="10px" 
            width="100%"
            height="45px"
            mt="2"
            _hover={{ backgroundColor: "teal.800" }}
          >
            {isLogin ? "LOGIN" : "DAFTAR SEKARANG"}
          </Button>

          {/* Teks navigasi untuk pindah form */}
          <Text textAlign="center" fontSize="sm" mt="4">
            {isLogin ? "Belum Punya Akun? " : "Sudah Punya Akun? "}
            <Link 
              color="teal.600" 
              fontWeight="bold" 
              onClick={() => setIsLogin(!isLogin)}
              style={{ cursor: 'pointer', textDecoration: 'underline' }}
            >
              {isLogin ? "Daftar Disini" : "Login Disini"}
            </Link>
          </Text>
        </CardBody>
      </CardRoot>
    </Box>
  );
};

export default Login;
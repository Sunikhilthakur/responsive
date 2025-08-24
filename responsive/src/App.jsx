// App.jsx
import {
  ChakraProvider,
  Box,
  Flex,
  Grid,
  Button,
  VStack,
  Text,
  extendTheme,
  HStack,
} from "@chakra-ui/react";
import { useContext } from "react";
import { AuthContext, AuthProvider } from "./AuthContext";
import { ThemeContext, ThemeProvider } from "./ThemeContext";

function Dashboard() {
  const { isLoggedIn, toggleAuth } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  // Define custom theme
  const customTheme = extendTheme({
    styles: {
      global: {
        body: {
          bg: theme === "light" ? "gray.50" : "gray.800",
          color: theme === "light" ? "black" : "white",
        },
      },
    },
  });

  return (
    <ChakraProvider theme={customTheme}>
      <Flex direction="column" minH="100vh">
        {/* Navbar */}
        <Flex
          as="nav"
          bg={theme === "light" ? "gray.200" : "gray.700"}
          p="4"
          justify="space-between"
          align="center"
        >
          <Text fontWeight="bold">
            Status: {isLoggedIn ? "Logged In" : "Logged Out"}
          </Text>
          <HStack spacing="4">
            <Button onClick={toggleAuth}>
              {isLoggedIn ? "Logout" : "Login"}
            </Button>
            <Button onClick={toggleTheme}>
              Toggle {theme === "light" ? "Dark" : "Light"}
            </Button>
          </HStack>
        </Flex>

        <Flex flex="1">
          {/* Sidebar (hidden on small screens) */}
          <Box
            as="aside"
            w={{ base: "0", md: "250px" }}
            bg={theme === "light" ? "gray.100" : "gray.600"}
            p="4"
            display={{ base: "none", md: "block" }}
          >
            <Text fontSize="lg" mb="4" fontWeight="bold">
              Sidebar
            </Text>
            {isLoggedIn ? (
              <Text>Welcome back, User 👋</Text>
            ) : (
              <Text>Please log in to see more</Text>
            )}
          </Box>

          {/* Main Content */}
          <Box flex="1" p="4">
            <Grid
              templateColumns={{
                base: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              }}
              gap="6"
            >
              {["Product A", "Product B", "Product C", "Product D"].map(
                (prod) => (
                  <Box
                    key={prod}
                    p="6"
                    shadow="md"
                    borderRadius="md"
                    bg={theme === "light" ? "gray.200" : "gray.700"}
                  >
                    <Text fontWeight="bold">{prod}</Text>
                  </Box>
                )
              )}
            </Grid>
          </Box>
        </Flex>

        {/* Footer */}
        <Box
          as="footer"
          p="4"
          bg={theme === "light" ? "gray.300" : "gray.900"}
          textAlign="center"
        >
          <Text>© 2025 Dashboard App</Text>
        </Box>
      </Flex>
    </ChakraProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Dashboard />
      </ThemeProvider>
    </AuthProvider>
  );
}

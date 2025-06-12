import { Box } from "@chakra-ui/react";
import type { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <Box
      bg="#ffe4ec"
      minH="100vh"
      px={{ base: 4, md: 8 }}
      py={6}
      maxW="1200px"
      mx="auto"
    >
      {children}
    </Box>
  );
};

export default Layout;

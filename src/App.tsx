import React from "react";
import { Container, Box } from "@mui/material";
import "./App.css";
import ChangeCrypto from "./components/ChangeCrypto/ChangeCrypto";

function App() {
  return (
    <Container maxWidth="sm">
      <Box sx={{ my: 4 }}>
        <ChangeCrypto />
      </Box>
    </Container>
  );
}

export default App;

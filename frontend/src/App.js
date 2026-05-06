import React from "react";

import {
  Container,
  Typography,
  Grid,
  Box,
} from "@mui/material";

import PriorityNotifications from "./components/PriorityNotifications";
import AllNotifications from "./components/AllNotifications";

import "./styles.css";

function App() {
  return (
    <div className="app-container">
      <Container maxWidth="xl">

        <Box
          sx={{
            background: "#0f172a",
            color: "white",
            padding: 3,
            borderRadius: 3,
            marginBottom: 4,
            textAlign: "center",
          }}
        >
          <Typography className="main-title">
            Campus Notification System
          </Typography>
        </Box>

        <Grid container spacing={4}>

          <Grid item xs={12} md={6}>
            <Box className="section-card">
              <PriorityNotifications />
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box className="section-card">
              <AllNotifications />
            </Box>
          </Grid>

        </Grid>
      </Container>
    </div>
  );
}

export default App;
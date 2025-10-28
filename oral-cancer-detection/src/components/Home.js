import React from "react";
import { Button, Typography, Box, Container, Divider, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const isAuthenticated = localStorage.getItem("userToken") !== null;

  const handleStartDiagnosis = () => {
    if (isAuthenticated) {
      navigate("/diagnosis");
    } else {
      navigate("/login");
    }
  };

  return (
    <Box sx={{ bgcolor: "background.default", color: "text.primary", textAlign: "center", py: 6 }}>
      <Container maxWidth="md">
        {/* Hero Section - Mission Statement */}
        <Typography variant="h2" sx={{ fontWeight: "bold", mb: 1 }}>
          OncoGuard
        </Typography>
        <Typography variant="h5" sx={{ opacity: 0.8, mb: 3 }}>
          AI-Powered Oral Cancer Detection
        </Typography>
        <Typography variant="body1" sx={{ fontSize: "1.2rem", lineHeight: "1.6", mb: 4 }}>
          Early detection saves lives. OncoGuard empowers individuals with AI-driven oral cancer screening,
          making early diagnosis accessible to all.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{
            px: 5,
            py: 1.5,
            borderRadius: "10px",
            fontSize: "1.1rem",
            fontWeight: "bold",
          }}
          onClick={handleStartDiagnosis}
        >
          Start Diagnosis
        </Button>

        <Divider sx={{ my: 6, width: "100%", bgcolor: "gray" }} />

        {/* Why OncoGuard? */}
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
          Why OncoGuard?
        </Typography>
        <Typography variant="body1" sx={{ fontSize: "1.1rem", lineHeight: "1.6", mb: 4 }}>
          Oral cancer often goes undiagnosed in its early stages, leading to late-stage detection and reduced survival rates.
          Our AI-powered tool provides fast, non-invasive screening, ensuring timely medical intervention for at-risk individuals.
        </Typography>

        <Divider sx={{ my: 6, width: "100%", bgcolor: "gray" }} />

        {/* How It Works - Step-by-Step Process */}
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 3 }}>
          How It Works
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} md={4}>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
              Step 1
            </Typography>
            <Typography variant="body1">Upload an image of the affected area.</Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
              Step 2
            </Typography>
            <Typography variant="body1">Our AI model analyzes the image for potential risks.</Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
              Step 3
            </Typography>
            <Typography variant="body1">Receive a confidence score and recommended next steps.</Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 6, width: "100%", bgcolor: "gray" }} />

        {/* Call to Action */}
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
          Take Charge of Your Health Today
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{
            px: 5,
            py: 1.5,
            borderRadius: "10px",
            fontSize: "1.1rem",
            fontWeight: "bold",
          }}
          onClick={handleStartDiagnosis}
        >
          Get Started
        </Button>

        {/* Footer Disclaimer */}
        <Box sx={{ mt: 6, fontSize: "0.9rem", opacity: 0.7 }}>
          * AI-based detection is not a substitute for medical diagnosis.
        </Box>
      </Container>
    </Box>
  );
};

export default Home;

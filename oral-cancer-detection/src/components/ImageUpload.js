import React, { useState } from "react";
import { 
  Button, Card, CardContent, Typography, CircularProgress, 
  IconButton, Box, ThemeProvider, createTheme 
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

const ImageUpload = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Theme Switching
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#0077ff" },
      secondary: { main: "#ff4081" }
    }
  });

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImage(file);

      // Preview the selected image
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!image) {
      alert("Please select an image.");
      return;
    }

    setLoading(true); // Show loading animation
    setPrediction(null);

    const formData = new FormData();
    formData.append("file", image);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      setPrediction(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          bgcolor: "background.default",
          color: "text.primary",
        }}
      >
        <Box sx={{ position: "absolute", top: 10, right: 10 }}>
          <IconButton onClick={() => setDarkMode(!darkMode)} color="primary">
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Box>

        <Typography variant="h3" gutterBottom sx={{ fontWeight: "bold" }}>
          OncoGuard
        </Typography>
        <Typography variant="h6" sx={{ mb: 3 }}>
          AI-Powered Oral Cancer Detection
        </Typography>

        <input type="file" accept="image/*" onChange={handleFileChange} hidden id="upload-input" />
        <label htmlFor="upload-input">
          <Button
            component="span"
            variant="contained"
            startIcon={<UploadFileIcon />}
            sx={{ mb: 2 }}
          >
            Upload Image
          </Button>
        </label>

        {preview && (
          <Box sx={{ mt: 2 }}>
            <img
              src={preview}
              alt="Preview"
              width="200"
              style={{ borderRadius: "10px", boxShadow: "0px 0px 10px rgba(0,0,0,0.2)" }}
            />
          </Box>
        )}

        <Button
          variant="contained"
          color="secondary"
          onClick={handleSubmit}
          disabled={loading}
          sx={{ mt: 2 }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Analyze Image"}
        </Button>

        {prediction && (
          <Card sx={{ mt: 3, p: 2, width: "300px", textAlign: "center", boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h5" color={prediction.label === "Cancerous" ? "error" : "primary"}>
                {prediction.label}
              </Typography>
              <Typography variant="body1">
                Confidence: <strong>{(prediction.confidence * 100).toFixed(2)}%</strong>
              </Typography>
            </CardContent>
          </Card>
        )}
      </Box>
    </ThemeProvider>
  );
};

export default ImageUpload;

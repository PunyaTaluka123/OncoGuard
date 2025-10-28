import React, { useState, useEffect } from "react";
import {
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  IconButton,
  Box,
  ThemeProvider,
  createTheme,
  LinearProgress,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useDropzone } from "react-dropzone";
import { jsPDF } from "jspdf";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ImageUpload = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true"; // Load from storage
  });

  // Apply theme globally
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#0077ff" },
      secondary: { main: "#ff4081" },
    },
  });

  // Toggle dark mode and save preference
  const handleToggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      localStorage.setItem("darkMode", newMode); // Save to storage
      return newMode;
    });
  };

  // Drag & Drop functionality
  const { getRootProps, getInputProps } = useDropzone({
    accept: "image/*",
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        setImage(file);
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result);
        };
        reader.readAsDataURL(file);
        toast.success("Image uploaded successfully!");
      }
    },
  });

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!image) {
      toast.error("Please select an image.");
      return;
    }

    setLoading(true);
    setUploadProgress(20);

    const formData = new FormData();
    formData.append("file", image);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });

      setUploadProgress(50);

      const data = await response.json();
      setPrediction(data);
      setUploadProgress(100);
      toast.success("Prediction successful!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to connect to the server.");
    } finally {
      setLoading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  };

  // Download results as a PDF report
  const handleDownloadReport = () => {
    if (!prediction) return;

    const doc = new jsPDF();
    doc.text("OncoGuard Detection Report", 20, 20);
    doc.text(`Result: ${prediction.label}`, 20, 40);
    doc.text(`Confidence: ${(prediction.confidence * 100).toFixed(2)}%`, 20, 50);

    if (preview) {
      doc.addImage(preview, "JPEG", 20, 70, 100, 100);
    }

    doc.save("OncoGuard_Report.pdf");
    toast.success("Report downloaded!");
  };

  // Reset and allow re-upload
  const handleReset = () => {
    setImage(null);
    setPreview(null);
    setPrediction(null);
    toast.info("You can now upload a new image.");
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
        {/* Dark Mode Toggle Button */}


        <Typography variant="h3" gutterBottom sx={{ fontWeight: "bold" }}>
          OncoGuard
        </Typography>
        <Typography variant="h6" sx={{ mb: 3 }}>
          AI-Powered Oral Cancer Detection
        </Typography>

        {!preview ? (
          <Box
            {...getRootProps()}
            sx={{
              border: "2px dashed gray",
              padding: "20px",
              textAlign: "center",
              cursor: "pointer",
              borderRadius: "8px",
              width: "300px",
            }}
          >
            <input {...getInputProps()} />
            <Typography>Drag & Drop an image here, or click to select</Typography>
          </Box>
        ) : (
          <>
            <Box sx={{ mt: 2 }}>
              <img
                src={preview}
                alt="Preview"
                width="200"
                style={{
                  borderRadius: "10px",
                  boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
                }}
              />
            </Box>

            <Button
              variant="outlined"
              color="primary"
              onClick={handleReset}
              sx={{ mt: 2 }}
            >
              Upload a Different Image
            </Button>
          </>
        )}

        {preview && (
          <Button
            variant="contained"
            color="secondary"
            onClick={handleSubmit}
            disabled={loading}
            sx={{ mt: 2 }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Analyze Image"}
          </Button>
        )}

        {loading && (
          <LinearProgress
            sx={{ width: "80%", mt: 2 }}
            variant="determinate"
            value={uploadProgress}
          />
        )}

        {prediction && (
          <Card sx={{ mt: 3, p: 2, width: "300px", textAlign: "center", boxShadow: 3 }}>
            <CardContent>
              <Typography
                variant="h5"
                color={prediction.label === "Cancerous" ? "error" : "primary"}
              >
                {prediction.label}
              </Typography>
              <Typography variant="body1">
                Confidence: <strong>{(prediction.confidence * 100).toFixed(2)}%</strong>
              </Typography>
              <Button
                variant="outlined"
                sx={{ mt: 2 }}
                onClick={handleDownloadReport}
              >
                Download Report (PDF)
              </Button>
            </CardContent>
          </Card>
        )}

        <Typography variant="caption" sx={{ mt: 2, color: "gray" }}>
          * AI-based detection is not a substitute for a medical diagnosis. Consult a professional for confirmation.
        </Typography>
      </Box>
    </ThemeProvider>
  );
};

export default ImageUpload;

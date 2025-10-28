import React, { useState } from "react";
import { TextField, Button, Typography, Box, Container, IconButton, InputAdornment } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const RegisterPage = ({ setAuth }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = (event) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem("userToken", "authenticated");
      setAuth(true);
      navigate("/diagnosis");
    }, 1200); // Simulated loading time
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          bgcolor: "background.default",
          color: "text.primary",
          textAlign: "center",
          py: 6,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 3 }}>
          Create an Account
        </Typography>

        {/* Animated Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          style={{ width: "100%", maxWidth: 400 }}
        >
          <Box component="form" onSubmit={handleRegister} sx={{ width: "100%" }}>
            <TextField
              label="Full Name"
              fullWidth
              variant="outlined"
              sx={{ mb: 2 }}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              label="Email"
              type="email"
              fullWidth
              variant="outlined"
              sx={{ mb: 2 }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              fullWidth
              variant="outlined"
              sx={{ mb: 2 }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <motion.div
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ py: 1.5 }}
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Register"}
              </Button>
            </motion.div>
          </Box>
        </motion.div>

        <Typography variant="body2" sx={{ mt: 3 }}>
          Already have an account?{" "}
          <Button color="secondary" onClick={() => navigate("/login")}>
            Login Here
          </Button>
        </Typography>
      </Box>
    </Container>
  );
};

export default RegisterPage;

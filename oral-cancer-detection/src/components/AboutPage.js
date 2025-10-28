import React from "react";
import { Typography, Box } from "@mui/material";

const AboutPage = () => {
  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h4" gutterBottom>About Oral Cancer</Typography>
      <Typography variant="body1">
        Oral cancer is a serious condition that can affect the lips, tongue, cheeks, and throat.
        Early detection is key to successful treatment. Risk factors include tobacco use, alcohol
        consumption, and prolonged exposure to UV radiation.
      </Typography>
    </Box>
  );
};

export default AboutPage;

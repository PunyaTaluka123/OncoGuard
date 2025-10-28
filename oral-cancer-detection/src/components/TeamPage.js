import React from "react";
import { Typography, Box, Container, Grid, Card, CardContent, Avatar } from "@mui/material";

import saachiImage from "../assets/Saachi.jpg";
import kaavyaImage from "../assets/Kaavya.jpg";
import PunyaImage from "../assets/Punya.jpg";
const teamMembers = [
  {
    name: "Punya Taluka",
    role: "Lead Developer & AI/ML Engineer",
    image: PunyaImage, // Replace with actual image URL
    bio: "Developed the OncoGuard web platform and implemented AI/ML models for cancer detection.",
  },
  {
    name: "Saachi Sood",
    role: "Project Development & Networking Head",
    image: saachiImage, // Replace with actual image URL
    bio: "Led project development efforts and managed partnerships for OncoGuard’s outreach and impact.",
  },
  {
    name: "Kaavya Jain",  
    role: "Distribution & Media Head",
    image: kaavyaImage, // Replace with actual image URL
    bio: "Handled media relations and distribution strategies to maximize OncoGuard’s accessibility.",
  },
];

const Team = () => {
  return (
    <Box sx={{ bgcolor: "background.default", color: "text.primary", py: 6 }}>
      <Container maxWidth="md" sx={{ textAlign: "center" }}>
        {/* Page Title */}
        <Typography variant="h3" sx={{ fontWeight: "bold", mb: 3 }}>
          Meet the Minds Behind OncoGuard
        </Typography>
        <Typography variant="body1" sx={{ fontSize: "1.1rem", mb: 5 }}>
          A dedicated team leveraging AI and technology to make early oral cancer detection accessible to all.
        </Typography>

        {/* Team Members Grid */}
        <Grid container spacing={4} justifyContent="center">
          {teamMembers.map((member, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ bgcolor: "background.paper", textAlign: "center", p: 3 }}>
                <Avatar src={member.image} alt={member.name} sx={{ width: 100, height: 100, margin: "auto", mb: 2 }} />
                <CardContent>
                  <Typography variant="h5" sx={{ fontWeight: "bold" }}>{member.name}</Typography>
                  <Typography variant="body2" sx={{ color: "gray", mb: 2 }}>{member.role}</Typography>
                  <Typography variant="body2">{member.bio}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Team;

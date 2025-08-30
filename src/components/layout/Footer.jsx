import React from "react";
import { Box, Typography, IconButton, Tooltip } from "@mui/material";
import { styled } from "@mui/material/styles";
import RainbowButton from "../ui/RainbowButton";
import { motion } from "framer-motion";

// MUI Icons
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import MusicVideoIcon from "@mui/icons-material/MusicVideo"; // used for TikTok (closest option)

// Styled Components
const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: "#111",
  color: "#fff",
  padding: theme.spacing(10, 2),
  textAlign: "center",
  position: "relative",
}));

const FooterForm = styled("form")(({ theme }) => ({
  maxWidth: 600,
  margin: "0 auto",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
}));

const FooterInput = styled("input")(() => ({
  padding: "14px 20px",
  fontSize: "1rem",
  borderRadius: 8,
  border: "1px solid #555",
  backgroundColor: "#1a1a1a",
  color: "#fff",
  outline: "none",
  "&::placeholder": {
    color: "#aaa",
  },
  "&:focus": {
    borderColor: "#00eaff",
    boxShadow: "0 0 5px #00eaff",
  },
}));

const FooterTextArea = styled("textarea")(() => ({
  minHeight: 120,
  padding: "14px 20px",
  fontSize: "1rem",
  borderRadius: 8,
  border: "1px solid #555",
  backgroundColor: "#1a1a1a",
  color: "#fff",
  outline: "none",
  resize: "vertical",
  "&::placeholder": {
    color: "#aaa",
  },
  "&:focus": {
    borderColor: "#00eaff",
    boxShadow: "0 0 5px #00eaff",
  },
}));

const Footer = () => {
  return (
    <FooterContainer
      component={motion.div}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      id="contact"
    >
      <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
        Let's Connect
      </Typography>
      <Typography
        variant="h6"
        sx={{ maxWidth: 600, mx: "auto", mb: 6, color: "#ccc" }}
      >
        Have a question or want to work with us? Reach out—we're here to help and inspire.
      </Typography>

      <FooterForm onSubmit={(e) => e.preventDefault()}>
        <FooterInput type="text" placeholder="Full Name" required />
        <FooterInput type="email" placeholder="Email Address" required />
        <FooterTextArea placeholder="Your Message" required />
        <RainbowButton type="submit">Send Message</RainbowButton>
      </FooterForm>

      {/* Contact Details */}
      <Box
        sx={{
          mt: 6,
          color: "#aaa",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Typography variant="body2">
          <LocationOnIcon fontSize="small" sx={{ mr: 1 }} />
          58 5th Avenue, Colombo, Sri Lanka
        </Typography>
        <Typography variant="body2">
          <PhoneIcon fontSize="small" sx={{ mr: 1 }} />
          +94 77 123 4567
        </Typography>
        <Typography variant="body2">
          <EmailIcon fontSize="small" sx={{ mr: 1 }} />
          support@doubled.com
        </Typography>
        <Typography variant="body2">
          <AccessTimeIcon fontSize="small" sx={{ mr: 1 }} />
          Mon – Fri: 9AM – 6PM
        </Typography>
      </Box>

      {/* Social Media */}
      <Box sx={{ mt: 5 }}>
        <Typography variant="h6" sx={{ mb: 2, color: "#ccc" }}>
          Follow Us
        </Typography>
        <Box display="flex" justifyContent="center" gap={2}>
          <Tooltip title="Facebook">
            <IconButton
              component="a"
              href="https://facebook.com"
              target="_blank"
              sx={{ color: "#3b5998" }}
            >
              <FacebookIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Instagram">
            <IconButton
              component="a"
              href="https://instagram.com"
              target="_blank"
              sx={{ color: "#E1306C" }}
            >
              <InstagramIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="TikTok">
            <IconButton
              component="a"
              href="https://tiktok.com"
              target="_blank"
              sx={{ color: "#fff" }}
            >
              <MusicVideoIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </FooterContainer>
  );
};

export default Footer;

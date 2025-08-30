import React, { useState } from "react";
import Header from "../components/layout/Header";
import RainbowButton from "../components/ui/RainbowButton";
import { styled, keyframes } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import Footer from "../components/layout/Footer";

// Backgrounds
import background1 from "../assets/images/background1.jpg";
import background2 from "../assets/images/background2.jpg";
import background3 from "../assets/images/background3.jpg";

// Animations
const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const dragDropBounce = keyframes`
  0% { transform: translateY(-200px) rotate(-15deg); opacity: 0; }
  60% { transform: translateY(20px) rotate(5deg); opacity: 1; }
  80% { transform: translateY(-10px) rotate(-2deg); }
  100% { transform: translateY(0px) rotate(0deg); }
`;

// Styled Components
const HeroSection = styled(Box)(({ bg }) => ({
  minHeight: "100vh",
  backgroundImage: `url(${bg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundAttachment: "fixed",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  color: "#fff",
  position: "relative",
  overflow: "hidden",
  padding: "4rem 1rem",
  textAlign: "center",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.55)",
    zIndex: 1,
  },
  "& > *": {
    position: "relative",
    zIndex: 2,
    maxWidth: 1200,
    margin: "0 auto",
  },
}));

const HeroContent = styled(Box)({
  animation: `${fadeInUp} 2.3s ease forwards`,
  opacity: 0,
});

const Subtitle = styled(Typography)({
  animation: `${fadeIn} 2s ease forwards`,
  opacity: 0,
  animationDelay: "1.4s",
});

const BrandTitle = styled(Typography)(({ theme }) => ({
  fontSize: "3.5rem",
  fontWeight: 800,
  letterSpacing: 2,
  textTransform: "uppercase",
  marginBottom: theme.spacing(4),
  background: "linear-gradient(90deg, #00eaff, #ff00e0)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
}));

const ContactSection = styled(Box)(({ theme }) => ({
  backgroundColor: "#111",
  color: "#fff",
  padding: theme.spacing(10, 2),
  textAlign: "center",
}));

const ContactForm = styled("form")(({ theme }) => ({
  maxWidth: 600,
  margin: "0 auto",
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(2),
}));

const ContactInput = styled("input")(() => ({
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

const ContactTextArea = styled("textarea")(() => ({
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

const HomePage = () => {
  const [selectedProduct, setSelectedProduct] = useState(null); // 🔍 State for modal

  
  const closeModal = () => setSelectedProduct(null);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Header />

      {/* Hero Section 1 */}
      <HeroSection bg={background1}>
        <HeroContent>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              animation: `${dragDropBounce} 2.8s ease-out forwards`,
              opacity: 0,
            }}
          >
            <BrandTitle>Drag & Drop</BrandTitle>
          </Box>

          <Typography variant="h2" sx={{ fontWeight: 700, mb: 2 }}>
            Discover Your Fashion
          </Typography>
          <Subtitle variant="h5" sx={{ mb: 4 }}>
            Timeless elegance. Unmatched comfort.
          </Subtitle>
          <RainbowButton>Shop Now</RainbowButton>
        </HeroContent>
      </HeroSection>

      {/* About Section */}
      <HeroSection id="about" bg={background2}>
        <HeroContent>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            About Double D
          </Typography>
          <Subtitle variant="h6" sx={{ maxWidth: 700, mx: "auto", mb: 4 }}>
            At Double D, fashion meets identity. We're more than just a brand —
            we're a lifestyle. Our collections celebrate individuality,
            confidence, and bold expression. Join us in shaping the future of
            modern streetwear.
          </Subtitle>
        </HeroContent>
      </HeroSection>

      {/* Trending Section */}
      <HeroSection bg={background3}>
        <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
          Our Promise
        </Typography>
        <Subtitle variant="h6" sx={{ maxWidth: 700, mx: "auto", mb: 4 }}>
          We promise to bring you fashion that not only looks great but also
          feels right. Ethically made, sustainably sourced, and passionately
          delivered. That's the Double D way.
        </Subtitle>
        
      </HeroSection>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      )}

      {/* Footer */}
      <Footer />
    </Box>
  );
};

export default HomePage;

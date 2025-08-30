import React, { useEffect, useState } from "react";
import { styled, keyframes } from "@mui/material/styles";

// Slide-in animation
const slideIn = keyframes`
  0% {
    opacity: 0;
    transform: translateX(50px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
`;

const SlideshowContainer = styled("div")(({ theme }) => ({
  width: "100%",
  maxWidth: "600px", // max size for large screens
  height: "auto",
  aspectRatio: "4 / 3", // keeps a nice ratio
  borderRadius: "12px",
  overflow: "hidden",
  position: "relative",
  margin: "0 auto", // center in parent
  [theme.breakpoints.down("sm")]: {
    maxWidth: "100%",
    aspectRatio: "1 / 1",
  },
}));

const SlideImage = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  borderRadius: "12px",
  position: "absolute",
  top: 0,
  left: 0,
  opacity: 0,
  animation: `${slideIn} 1s ease-in-out`,
  transition: "opacity 1s ease-in-out",
});

const images = [
  "/assets/images/clothing1.jpg",
  "/assets/images/clothing2.jpg",
  "/assets/images/clothing3.jpg",
  "/assets/images/clothing4.jpg",
  "/assets/images/clothing5.jpg",
];

const PhotoGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SlideshowContainer>
      {images.map((src, index) => (
        <SlideImage
          key={index}
          src={src}
          alt={`Clothing ${index + 1}`}
          style={{
            opacity: index === currentIndex ? 1 : 0,
            zIndex: index === currentIndex ? 1 : 0,
          }}
        />
      ))}
    </SlideshowContainer>
  );
};

export default PhotoGallery;

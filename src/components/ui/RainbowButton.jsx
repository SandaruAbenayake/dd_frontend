import React from 'react';
import { styled, keyframes } from '@mui/material/styles';

// 🌈 Gradient shift animation
const rainbowAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

// ❄️ Snowfall animation
const snowFall = keyframes`
  0% {
    transform: translateY(-20%) rotate(0deg) translateX(0);
    opacity: 1;
  }
  50% {
    transform: translateY(50%) rotate(180deg) translateX(5px);
  }
  100% {
    transform: translateY(120%) rotate(360deg) translateX(-5px);
    opacity: 0;
  }
`;

const StyledButtonWrapper = styled('div')({
  position: 'relative',
  display: 'inline-block',
  overflow: 'hidden',
  borderRadius: '14px',
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
  
});

const StyledRainbowButton = styled('button')(({ theme }) => ({
  cursor: 'pointer',
  padding: theme.spacing(2.5, 7),
  fontSize: '1.4rem',
  fontWeight: 700,
  border: 'none',
  borderRadius: '14px',
  backgroundColor: '#000',
  color: '#fff',
  position: 'relative',
  zIndex: 1,
  transition: 'all 0.4s ease',
  backgroundSize: '400% 400%',
  boxShadow: 'inset 0 0 0 rgba(255, 255, 255, 0)',

  '&:hover': {
    backgroundImage: 'linear-gradient(135deg, #ff6ec4, #7873f5, #48c6ef, #6f86d6)',
    animation: `${rainbowAnimation} 4s ease infinite`,
    transform: 'scale(1.08)',
    color: '#fff',
    boxShadow:
      'inset 0 0 8px rgba(255, 255, 255, 0.2), 0 8px 20px rgba(0,0,0,0.25), 0 0 20px rgba(72, 198, 239, 0.6)',
    textShadow: '0 0 3px #fff, 0 0 5px rgba(255,255,255,0.3)',
  },

  '&:active': {
    transform: 'scale(0.95)',
  },
}));

const Snowflake = styled('div')(({ size, left, delay, duration, color }) => ({
  position: 'absolute',
  top: '-10%',
  left: `${left}%`,
  fontSize: `${size}px`,
  color: color,
  opacity: 0.8,
  textShadow: '0 0 6px rgba(255, 255, 255, 0.8)',
  animation: `${snowFall} ${duration}s linear ${delay}s infinite`,
  pointerEvents: 'none',
  zIndex: 2,
}));

const flakeChars = ['❄', '✻', '❅', '❆'];
const flakeColors = ['#ffffff', '#cce7ff', '#e0f7fa'];

const RainbowButton = ({ children, onClick, ...props }) => {
  const snowflakes = Array.from({ length: 12 }).map(() => ({
    size: Math.random() * 6 + 12,
    left: Math.random() * 100,
    delay: Math.random() * 6,
    duration: Math.random() * 3 + 2,
    char: flakeChars[Math.floor(Math.random() * flakeChars.length)],
    color: flakeColors[Math.floor(Math.random() * flakeColors.length)],
  }));

  return (
    <StyledButtonWrapper>
      {snowflakes.map((flake, index) => (
        <Snowflake
          key={index}
          size={flake.size}
          left={flake.left}
          delay={flake.delay}
          duration={flake.duration}
          color={flake.color}
        >
          {flake.char}
        </Snowflake>
      ))}
      <StyledRainbowButton onClick={onClick} {...props}>
        {children}
      </StyledRainbowButton>
    </StyledButtonWrapper>
  );
};

export default RainbowButton;

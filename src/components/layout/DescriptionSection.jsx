import React from 'react';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// Styled Paper with background image and gradient
const StyledPaper = styled(Paper)(({ theme }) => ({
  backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.95), rgba(255,255,255,0.9)), url('https://images.unsplash.com/photo-1542060748-10c28b62716c?auto=format&fit=crop&w=1400&q=80')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  padding: theme.spacing(6),
  borderRadius: '20px',
  boxShadow: 'none',
  border: 'none',
  textAlign: 'left',
  fontFamily: "'Poppins', sans-serif",
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(4),
  },
}));

const Title = styled(Typography)(({ theme }) => ({
  fontSize: '2.2rem',
  fontWeight: 700,
  color: '#1a1a1a',
  marginBottom: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.6rem',
  },
}));

const Description = styled(Typography)(({ theme }) => ({
  fontSize: '1.1rem',
  color: '#333',
  maxWidth: '680px',
  lineHeight: 1.6,
  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem',
  },
}));

const DescriptionSection = () => {
  return (
    <Box display="flex" justifyContent="center" alignItems="center" p={2}>
      <StyledPaper elevation={3}>
        <Title variant="h4">Discover Your Style</Title>
        <Description variant="body1">
          Welcome to our casual clothing shop! Find the latest trends and timeless styles, curated to keep you confident, comfortable, and effortlessly stylish — every day. From soft cotton tees to versatile denim and outerwear, we’ve got your wardrobe covered.
        </Description>
      </StyledPaper>
    </Box>
  );
};

export default DescriptionSection;

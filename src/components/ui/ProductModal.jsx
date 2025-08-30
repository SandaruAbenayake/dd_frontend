import React from 'react';
import {
  Box,
  Typography,
  IconButton,
  Button,
  Divider,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const ProductModal = ({ product, onClose }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  if (!product) return null;

  return (
    <Box
      onClick={onClose}
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 1300,
        bgcolor: 'rgba(0,0,0,0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflowY: 'auto',
        px: 2,
      }}
    >
      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{
          bgcolor: 'white',
          borderRadius: 3,
          maxWidth: 1000,
          width: '100%',
          p: 4,
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          boxShadow: 6,
        }}
      >
        {/* Left - Product Image */}
        <Box
          sx={{
            flex: 1,
            mb: isMobile ? 3 : 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            maxHeight: 500,
            overflow: 'hidden',
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: '100%',
              borderRadius: 16,
              objectFit: 'cover',
              maxHeight: 460,
            }}
          />
        </Box>

        {/* Right - Product Details */}
        <Box sx={{ flex: 1, pl: isMobile ? 0 : 4 }}>
          {/* Top Row: Title & Close */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" fontWeight={600}>
              {product.title}
            </Typography>
            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Price */}
          <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
            Rs 3,990.00{' '}
            <Typography component="span" color="text.secondary" sx={{ textDecoration: 'line-through', ml: 1 }}>
              Rs 7,990.00
            </Typography>
          </Typography>

          <Typography sx={{ mt: 2, color: 'text.secondary' }}>
            Spotlight-stealing style. Premium fabric. Trend-leading design.
          </Typography>

          {/* Color */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle2">Color: Maroon</Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              {['#800000', '#000000', '#ffffff'].map((color, i) => (
                <Box
                  key={i}
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    bgcolor: color,
                    border: '2px solid',
                    borderColor: color === '#800000' ? 'black' : 'gray',
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* Size */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle2">Size:</Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
              {['S', 'M', 'L'].map((size) => (
                <Button
                  key={size}
                  variant={size === 'L' ? 'outlined' : 'text'}
                  sx={{
                    minWidth: 48,
                    px: 2,
                    borderRadius: 2,
                    borderColor: size === 'L' ? 'black' : 'transparent',
                    color: 'text.primary',
                    fontWeight: 500,
                  }}
                >
                  {size}
                </Button>
              ))}
            </Box>
          </Box>

          {/* Quantity */}
          <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button variant="outlined" sx={{ minWidth: 36 }}>
              -
            </Button>
            <Typography>1</Typography>
            <Button variant="outlined" sx={{ minWidth: 36 }}>
              +
            </Button>
          </Box>

          {/* Add to Cart */}
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 4,
              borderRadius: 99,
              background: 'linear-gradient(135deg, #111, #444)',
              py: 1.5,
              fontWeight: 600,
              fontSize: '1rem',
              '&:hover': {
                background: 'linear-gradient(135deg, #000, #222)',
              },
            }}
          >
            ADD TO CART
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductModal;

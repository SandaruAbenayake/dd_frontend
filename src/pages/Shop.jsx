import React, { useState } from 'react';
import { Box, Typography, Card, CardMedia, CardContent, Button } from '@mui/material';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ProductModal from '../components/ui/ProductModal';

const Shop = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const allProducts = [
    {
      title: "Slim Fit T-shirt",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dCUyMHNoaXJ0fGVufDB8fDB8fHww",
      price: "$2,450.00",
    },
    {
      title: "City Crew Hoodie",
      image: "https://plus.unsplash.com/premium_photo-1690034979560-d8a1fecb653e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      price: "$4,250.00",
    },
    {
      title: "Wuffle Oversize Teez",
      image: "https://i.pinimg.com/736x/41/91/18/419118b2f30a6522831d914d43c48a5a.jpg",
      price: "$3,990.00",
    },
  ];

  const openModal = (product) => setSelectedProduct(product);
  const closeModal = () => setSelectedProduct(null);

  return (
    <>
      <Header />

      <Box
        className="px-4 md:px-16 py-12 min-h-screen bg-gray-50"
        sx={{ paddingTop: '120px' }}
      >
        <Typography variant="h4" fontWeight="bold" mb={4}>
          Products
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(1, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 4,
          }}
        >
          {allProducts.map((item, index) => (
            <Card
              key={index}
              sx={{
                borderRadius: 4,
                boxShadow: 3,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
              }}
            >
              <CardMedia
                component="img"
                image={item.image}
                alt={item.title}
                sx={{
                  height: 220,
                  objectFit: 'cover',
                }}
              />
              <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" gutterBottom>
                    {item.price}
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  onClick={() => openModal(item)}
                  sx={{ mt: 2 }}
                  fullWidth
                >
                  View Product
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={closeModal} />
      )}

      <Footer />
    </>
  );
};

export default Shop;

import React, { useState } from 'react';
import {
  TextField, Paper, Typography, Box, useMediaQuery, useTheme,
  FormControl, InputLabel, InputAdornment, IconButton, OutlinedInput
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import Button from '../components/ui/Button';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const SignIn = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClickShowPassword = () => setShowPassword(prev => !prev);
  const handleMouseDownPassword = (e) => e.preventDefault();

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return alert("All fields required.");
    if (!isValidEmail(formData.email)) return alert("Invalid email format.");

    try {
      const res = await fetch("http://localhost:5005/dd/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) return alert(data.message || "Login failed");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify({
        _id: data._id, name: data.name, email: data.email
      }));

      alert("Login successful!");
      navigate("/UserProfile");
    } catch (error) {
      console.error("Login Error:", error);
      alert("Login failed. Try again.");
    }
  };

  return (
    <>
      <Header />
      <Box sx={{ pt: "120px", pb: "60px" }}>
        <Paper elevation={3} sx={{ maxWidth: 400, mx: "auto", p: isSmallScreen ? 3 : 4, borderRadius: 3 }}>
          <Typography variant="h5" align="center" fontWeight="bold" gutterBottom>Welcome Back</Typography>

          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} fullWidth required />

            <FormControl variant="outlined">
              <InputLabel>Password</InputLabel>
              <OutlinedInput
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                name="password"
                onChange={handleChange}
                fullWidth
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
                label="Password"
              />
            </FormControl>

            <Button variant="primary" type="submit">Sign In</Button>
          </Box>

          <Typography variant="body2" align="center" sx={{ mt: 3 }}>
            Don’t have an account? <Link to="/signup">Create one</Link>
          </Typography>
        </Paper>
      </Box>
      <Footer />
    </>
  );
};

export default SignIn;

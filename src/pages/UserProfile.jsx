import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
  Avatar,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Header from "../components/layout/Header";

const provinces = [
  "Central Province", "Eastern Province", "Northern Province",
  "Southern Province", "Western Province", "North Central Province",
  "North Western Province", "Sabaragamuwa Province", "Uva Province",
];

const UserProfile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    whatsapp: "",
    address: "",
    town: "",
    province: "",
    password: "",
    profilePic: null,
  });

  const [profilePicFile, setProfilePicFile] = useState(null);
  const [profilePicPreview, setProfilePicPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // ✅ Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser((prev) => ({
        ...prev,
        ...JSON.parse(storedUser),
      }));
    }
  }, []);

  // ✅ Preview uploaded image
  useEffect(() => {
    if (!profilePicFile) {
      setProfilePicPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(profilePicFile);
    setProfilePicPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [profilePicFile]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleProfilePicChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfilePicFile(e.target.files[0]);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!user.name.trim()) newErrors.name = "Name is required";
    if (!user.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(user.email)) newErrors.email = "Invalid email";
    if (user.whatsapp && !/^\d{10}$/.test(user.whatsapp))
      newErrors.whatsapp = "WhatsApp must be exactly 10 digits";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;

    // TODO: Replace with actual API call to update user info
    // Optionally send profilePicFile if uploading
    localStorage.setItem("user", JSON.stringify(user));
    alert("Profile saved successfully!");
  };

  const handleDelete = () => setDeleteDialogOpen(true);

  const confirmDelete = () => {
    setDeleteDialogOpen(false);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    alert("Account deleted");
    window.location.href = "/"; // redirect to home or login
  };

  return (
    <>
      <Header />
      <Box sx={{ pt: "100px", pb: "50px" }}>
        <Paper
          elevation={3}
          sx={{
            maxWidth: 600,
            mx: "auto",
            p: 4,
            borderRadius: 3,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <Typography variant="h5" fontWeight="bold" align="center">
            User Profile
          </Typography>

          {/* Profile Picture */}
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2, position: "relative" }}>
            <Avatar
              src={profilePicPreview || user.profilePic || undefined}
              sx={{ width: 120, height: 120, bgcolor: "primary.main", fontSize: 48 }}
            >
              {user.name ? user.name.charAt(0) : "U"}
            </Avatar>
            <input
              type="file"
              accept="image/*"
              id="profile-pic-upload"
              style={{ display: "none" }}
              onChange={handleProfilePicChange}
            />
            <label htmlFor="profile-pic-upload">
              <IconButton
                color="primary"
                aria-label="upload picture"
                component="span"
                sx={{
                  position: "absolute",
                  bottom: 0,
                  right: "calc(50% - 60px)",
                  bgcolor: "background.paper",
                  borderRadius: "50%",
                  boxShadow: 3,
                }}
              >
                <EditIcon />
              </IconButton>
            </label>
          </Box>

          {/* Form Fields */}
          <TextField
            label="Full Name"
            name="name"
            value={user.name}
            onChange={handleInputChange}
            error={!!errors.name}
            helperText={errors.name}
            fullWidth
          />
          <TextField
            label="Email Address"
            name="email"
            type="email"
            value={user.email}
            onChange={handleInputChange}
            error={!!errors.email}
            helperText={errors.email}
            fullWidth
          />
          <TextField
            label="WhatsApp Number"
            name="whatsapp"
            value={user.whatsapp}
            onChange={handleInputChange}
            error={!!errors.whatsapp}
            helperText={errors.whatsapp}
            inputProps={{ maxLength: 10 }}
            fullWidth
          />
          <TextField
            label="Address"
            name="address"
            value={user.address}
            onChange={handleInputChange}
            fullWidth
          />
          <TextField
            label="Town"
            name="town"
            value={user.town}
            onChange={handleInputChange}
            fullWidth
          />
          <TextField
            select
            label="Province"
            name="province"
            value={user.province}
            onChange={handleInputChange}
            fullWidth
          >
            {provinces.map((prov) => (
              <MenuItem key={prov} value={prov}>
                {prov}
              </MenuItem>
            ))}
          </TextField>

          {/* Password */}
          <TextField
            label="New Password"
            name="password"
            type="password"
            value={user.password}
            onChange={handleInputChange}
            helperText="Leave blank to keep current password"
            fullWidth
          />

          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
            <Button variant="contained" color="error" startIcon={<DeleteIcon />} onClick={handleDelete}>
              Delete Account
            </Button>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Save Changes
            </Button>
          </Box>
        </Paper>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
          <DialogTitle>Confirm Account Deletion</DialogTitle>
          <DialogContent>
            <DialogContentText>
              Are you sure you want to delete your account? This action is irreversible.
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button color="error" onClick={confirmDelete}>Delete</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </>
  );
};

export default UserProfile;

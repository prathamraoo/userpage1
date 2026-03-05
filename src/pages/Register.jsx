import React, { useState } from "react";
import { Box, Button, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = await api.post("/users/register", {
        username: form.username,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });

      if (res.data.success) {
        alert("Registration successful! Please login.");
        navigate("/login");
      } else {
        alert(res.data.message || "Registration failed");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Registration error");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "80vh",
        gap: 2,
        px: 2,
      }}
    >
      <TextField
        label="Username"
        variant="outlined"
        name="username"
        onChange={handleChange}
        value={form.username}
        fullWidth
      />

      <TextField
        label="Email"
        variant="outlined"
        name="email"
        type="email"
        onChange={handleChange}
        value={form.email}
        fullWidth
      />

      <TextField
        label="Phone (optional)"
        variant="outlined"
        name="phone"
        onChange={handleChange}
        value={form.phone}
        fullWidth
      />

      <TextField
        label="Password"
        variant="outlined"
        type="password"
        name="password"
        onChange={handleChange}
        value={form.password}
        fullWidth
      />

      <Button variant="contained" onClick={handleSubmit} sx={{ mt: 1 }}>
        Register
      </Button>

      <Button
        variant="text"
        onClick={() => navigate("/login")}
        sx={{ mt: 1 }}
      >
        Already have an account? Login
      </Button>
    </Box>
  );
}

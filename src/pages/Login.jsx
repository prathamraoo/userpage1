import React, { useState } from "react";
import { Box, Button, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [form, setForm] = useState({ useremail: "", userpassword: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      // adapt to project's API; use username/email field as required by backend
      const res = await api.post("/users/login", {
        username: form.useremail,
        password: form.userpassword,
      });

      if (res.data.token) {
        // flatten user and token so rest of app stays compatible
        const { token, user } = res.data;
        localStorage.setItem(
          "currentUser",
          JSON.stringify({ ...user, token })
        );
        navigate("/booking");
      } else {
        alert(res.data.error || "Login failed");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Login error");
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
        label="Email or Username"
        variant="outlined"
        name="useremail"
        onChange={handleChange}
        value={form.useremail}
        fullWidth
      />
      <TextField
        label="Password"
        variant="outlined"
        type="password"
        name="userpassword"
        onChange={handleChange}
        value={form.userpassword}
        fullWidth
      />

      <Button variant="contained" onClick={handleSubmit} sx={{ mt: 1 }}>
        Login
      </Button>

      <Button
        variant="text"
        onClick={() => navigate("/register")}
        sx={{ mt: 1 }}
      >
        Don't have an account? Register
      </Button>
    </Box>
  );
}

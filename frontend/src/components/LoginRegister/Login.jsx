import React, { useState } from "react";
import { TextField, Button, Typography, Paper, Alert } from "@mui/material";

// --- BƯỚC 1: TỰ ĐỘNG LẤY URL BACKEND (8081) ---
const getBackendUrl = () => {
  const host = window.location.hostname; // Ví dụ: sfq8ch-3001.csb.app
  if (host.includes("csb.app")) {
    const backendHost = host
      .replace("-3000", "-8081")
      .replace("-3001", "-8081");
    return `https://${backendHost}/api`;
  }
  return "http://localhost:8081/api";
};
const backendUrl = getBackendUrl();
// ---------------------------------------------

const Login = ({ onLogin }) => {
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");

    if (!loginName || !loginPassword) {
      setLoginError("Please enter both login name and password");
      return;
    }

    try {
      // SỬA TẠI ĐÂY: Thay localhost bằng backendUrl
      const response = await fetch(`${backendUrl}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login_name: loginName,
          password: loginPassword,
        }),
        // Thêm credentials để đồng bộ với Backend CORS
        credentials: "include",
      });

      const data = await response.json();

      if (response.status === 200) {
        localStorage.setItem("token", data.token); // Lưu vé thông hành
        onLogin(data);
      } else {
        setLoginError(data.error || "Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Login failed. Connection error to server.");
    }
  };

  return (
    <Paper className="login-section" elevation={3} sx={{ p: 4, mt: 4 }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
        Login
      </Typography>
      <form onSubmit={handleLogin}>
        <TextField
          fullWidth
          label="Login Name"
          variant="outlined"
          margin="normal"
          value={loginName}
          onChange={(e) => setLoginName(e.target.value)}
        />
        <TextField
          fullWidth
          label="Password"
          type="password"
          variant="outlined"
          margin="normal"
          value={loginPassword}
          onChange={(e) => setLoginPassword(e.target.value)}
        />
        {loginError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {loginError}
          </Alert>
        )}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 3, py: 1.5 }}
        >
          Login
        </Button>
      </form>
    </Paper>
  );
};

export default Login;

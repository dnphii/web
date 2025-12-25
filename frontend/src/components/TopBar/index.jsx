import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Button, Box, Input } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

import "./styles.css";

// --- BƯỚC 1: TỰ ĐỘNG LẤY URL BACKEND (8081) TỪ TRÌNH DUYỆT ---
const getBackendUrl = () => {
  const host = window.location.hostname; // Lấy mã sandbox hiện tại
  if (host.includes("csb.app")) {
    // Tự động chuyển đổi từ cổng frontend (3000/3001) sang cổng backend (8081)
    const backendHost = host
      .replace("-3000", "-8081")
      .replace("-3001", "-8081");
    return `https://${backendHost}/api`;
  }
  return "http://localhost:8081/api";
};
const backendUrl = getBackendUrl();
// -----------------------------------------------------------

/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar({ user, onLogout, onPhotoUploaded }) {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;
  const [contextMessage, setContextMessage] = useState("Photo Sharing");
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      const userDetailMatch = pathname.match(/\/users\/([^/]+)/);
      const userPhotosMatch = pathname.match(/\/photos\/([^/]+)/);

      let userId;
      if (userDetailMatch) {
        userId = userDetailMatch[1];
        const userData = await fetchModel(`/user/${userId}`);
        if (userData) {
          setContextMessage(`${userData.first_name} ${userData.last_name}`);
        }
      } else if (userPhotosMatch) {
        userId = userPhotosMatch[1];
        const userData = await fetchModel(`/user/${userId}`);
        if (userData) {
          setContextMessage(
            `Photos of ${userData.first_name} ${userData.last_name}`
          );
        }
      } else {
        setContextMessage("Photo Sharing");
      }
    };

    fetchUserData();
  }, [pathname]);

  // SỬA HÀM LOGOUT: Sử dụng backendUrl động và thêm credentials
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`${backendUrl}/admin/logout`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include", // Quan trọng để gửi kèm session/cookie trên Cloud
      });
      localStorage.removeItem("token");
      onLogout();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
      localStorage.removeItem("token");
      onLogout();
      navigate("/");
    }
  };

  // SỬA HÀM UPLOAD: Sử dụng backendUrl động và thêm credentials
  const handlePhotoUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploadError("");
    const formData = new FormData();
    formData.append("photo", file);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${backendUrl}/photo/new`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
        credentials: "include", // Cần thiết để vượt qua chính sách CORS của Sandbox
      });

      if (response.status === 200) {
        alert("Photo uploaded successfully!");
        if (onPhotoUploaded) {
          onPhotoUploaded();
        }
        // Chuyển hướng đến trang ảnh của người dùng
        if (user) {
          navigate(`/photos/${user._id}`);
        }
      } else {
        setUploadError("Failed to upload photo");
      }
    } catch (error) {
      console.error("Photo upload failed:", error);
      setUploadError("Failed to upload photo");
    }

    // Reset input
    event.target.value = "";
  };

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h5" color="inherit">
          B22DCAT220
        </Typography>
        <Typography variant="h5" color="inherit">
          {contextMessage}
        </Typography>
        <Box>
          {user ? (
            <Box display="flex" alignItems="center" gap={2}>
              <Typography variant="body1" color="inherit">
                Hi {user.first_name}
              </Typography>
              <label htmlFor="photo-upload">
                <Input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  style={{ display: "none" }}
                />
                <Button variant="contained" component="span">
                  Add Photo
                </Button>
              </label>
              <Button
                variant="contained"
                color="secondary"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </Box>
          ) : (
            <Typography variant="body1" color="inherit">
              Please Login
            </Typography>
          )}
        </Box>
      </Toolbar>
      {uploadError && (
        <Typography
          color="error"
          style={{ textAlign: "center", padding: "5px" }}
        >
          {uploadError}
        </Typography>
      )}
    </AppBar>
  );
}

export default TopBar;

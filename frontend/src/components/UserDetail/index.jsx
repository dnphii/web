import React, { useState, useEffect } from "react";
import {
  Typography,
  Paper,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

import "./styles.css";

// Tự động lấy URL backend cho CodeSandbox
const getBackendUrl = () => {
  const host = window.location.hostname;
  if (host.includes("csb.app")) {
    const backendHost = host
      .replace("-3000", "-8081")
      .replace("-3001", "-8081");
    return `https://${backendHost}`;
  }
  return "http://localhost:8081";
};
const backendUrl = getBackendUrl();

function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [openEdit, setOpenEdit] = useState(false);

  // State quản lý form sửa thông tin
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    location: "",
    occupation: "",
    description: "",
  });

  const fetchData = async () => {
    const data = await fetchModel("/user/" + userId);
    if (data) {
      setUser(data);
      // Cập nhật form với dữ liệu hiện tại của user
      setFormData({
        first_name: data.first_name || "",
        last_name: data.last_name || "",
        location: data.location || "",
        occupation: data.occupation || "",
        description: data.description || "",
      });
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setCurrentUserId(payload.user_id);
    }
    fetchData();
  }, [userId]);

  const handleUpdateProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${backendUrl}/api/user/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      if (response.ok) {
        setOpenEdit(false);
        fetchData(); // Tải lại thông tin mới nhất
      } else {
        alert("Failed to update profile");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  if (!user) return <Typography>Loading user data...</Typography>;

  return (
    <Paper style={{ padding: 16 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h4">
          {user.first_name} {user.last_name}
        </Typography>

        {/* NÚT EDIT CHỈ HIỆN KHI XEM TRANG CỦA CHÍNH MÌNH */}
        {userId === currentUserId && (
          <Button variant="outlined" onClick={() => setOpenEdit(true)}>
            Edit Profile
          </Button>
        )}
      </Box>

      <Typography
        variant="body2"
        color="textSecondary"
        gutterBottom
        sx={{ mt: 1 }}
      >
        {user.photo_count || 0} photos •{" "}
        <Link to={`/commentsOf/${user._id}`}>
          {user.comment_count || 0} comments
        </Link>
      </Typography>

      <Box sx={{ mt: 2 }}>
        <Typography variant="body1">
          <strong>Location:</strong> {user.location}
        </Typography>
        <Typography variant="body1">
          <strong>Occupation:</strong> {user.occupation}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          <strong>Description:</strong>
        </Typography>
        <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
          {user.description}
        </Typography>
      </Box>

      <Button
        variant="contained"
        color="primary"
        component={Link}
        to={`/photos/${user._id}`}
        sx={{ mt: 3 }}
      >
        View Photos
      </Button>

      {/* DIALOG CHỈNH SỬA THÔNG TIN */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth>
        <DialogTitle>Update Profile</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="First Name"
            margin="normal"
            value={formData.first_name}
            onChange={(e) =>
              setFormData({ ...formData, first_name: e.target.value })
            }
          />
          <TextField
            fullWidth
            label="Last Name"
            margin="normal"
            value={formData.last_name}
            onChange={(e) =>
              setFormData({ ...formData, last_name: e.target.value })
            }
          />
          <TextField
            fullWidth
            label="Location"
            margin="normal"
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
          />
          <TextField
            fullWidth
            label="Occupation"
            margin="normal"
            value={formData.occupation}
            onChange={(e) =>
              setFormData({ ...formData, occupation: e.target.value })
            }
          />
          <TextField
            fullWidth
            label="Description"
            margin="normal"
            multiline
            rows={4}
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpdateProfile}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
}

export default UserDetail;

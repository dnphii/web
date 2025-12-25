import React, { useState, useEffect } from "react";
import {
  Typography,
  Card,
  CardMedia,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider,
  TextField,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useParams, Link } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";

import "./styles.css";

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

function UserPhotos({ photoUploadTrigger }) {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]); // Khởi tạo là mảng rỗng
  const [commentTexts, setCommentTexts] = useState({});
  const [editingComment, setEditingComment] = useState(null);
  const [editCommentText, setEditCommentText] = useState("");
  const [currentUserId, setCurrentUserId] = useState(null);
  const [viewingPhoto, setViewingPhoto] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setCurrentUserId(payload.user_id);
    }
  }, []);

  // --- SỬA HÀM FETCH ĐỂ TRÁNH LỖI .MAP ---
  const fetchPhotos = async () => {
    try {
      const data = await fetchModel("/photo/user/" + userId);
      // Kiểm tra nếu data trả về là mảng thì mới set, nếu không thì set mảng rỗng
      if (data && Array.isArray(data)) {
        setPhotos(data);
      } else {
        console.error("Dữ liệu trả về không phải mảng:", data);
        setPhotos([]);
      }
    } catch (error) {
      console.error("Lỗi khi fetch ảnh:", error);
      setPhotos([]);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, [userId, photoUploadTrigger]);

  const handleLike = async (photoId) => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`${backendUrl}/api/photo/like/${photoId}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      fetchPhotos();
    } catch (err) {
      console.error("Lỗi khi Like:", err);
    }
  };

  const handleCommentSubmit = async (photoId) => {
    const commentText = commentTexts[photoId];
    if (!commentText || commentText.trim() === "") return;
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${backendUrl}/api/photo/commentsOfPhoto/${photoId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ comment: commentText }),
          credentials: "include",
        }
      );
      if (response.status === 200) {
        setCommentTexts({ ...commentTexts, [photoId]: "" });
        fetchPhotos();
      }
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  // Các hàm handleDeleteComment, handleUpdateComment, handleDeletePhoto giữ nguyên logic cũ...
  const handleDeleteComment = async (photoId, commentId) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      const token = localStorage.getItem("token");
      await fetch(
        `${backendUrl}/api/photo/commentsOfPhoto/${photoId}/${commentId}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
          credentials: "include",
        }
      );
      fetchPhotos();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateComment = async (photoId) => {
    try {
      const token = localStorage.getItem("token");
      await fetch(
        `${backendUrl}/api/photo/commentsOfPhoto/${photoId}/${editingComment._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ comment: editCommentText }),
          credentials: "include",
        }
      );
      setEditingComment(null);
      fetchPhotos();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeletePhoto = async (photoId) => {
    if (!window.confirm("Delete this photo?")) return;
    try {
      const token = localStorage.getItem("token");
      await fetch(`${backendUrl}/api/photo/${photoId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
        credentials: "include",
      });
      fetchPhotos();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ p: 2 }}>
      {/* SỬA ĐOẠN MAP ĐỂ KIỂM TRA MẢNG */}
      {Array.isArray(photos) && photos.length > 0 ? (
        photos.map((photo) => (
          <Card key={photo._id} sx={{ mb: 4, boxShadow: 3 }}>
            <CardMedia
              src={`${backendUrl}/images/${photo.file_name}`}
              component="img"
              height="450"
              alt="User Post"
              onClick={() => setViewingPhoto(photo)}
              sx={{ cursor: "pointer", objectFit: "cover" }}
            />
            <CardContent>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography variant="caption" color="text.secondary">
                  Posted: {new Date(photo.date_time).toLocaleString()}
                </Typography>
                <Box display="flex" gap={1}>
                  <Button
                    size="small"
                    variant="outlined"
                    color={
                      photo.likes?.includes(currentUserId) ? "error" : "primary"
                    }
                    startIcon={
                      photo.likes?.includes(currentUserId) ? (
                        <FavoriteIcon />
                      ) : (
                        <FavoriteBorderIcon />
                      )
                    }
                    onClick={() => handleLike(photo._id)}
                  >
                    {photo.likes?.length || 0} Likes
                  </Button>
                  {photo.user_id === currentUserId && (
                    <Button
                      size="small"
                      color="error"
                      variant="contained"
                      onClick={() => handleDeletePhoto(photo._id)}
                    >
                      Delete Photo
                    </Button>
                  )}
                </Box>
              </Box>

              <Typography
                variant="h6"
                sx={{ borderBottom: 1, borderColor: "divider", pb: 1 }}
              >
                Comments
              </Typography>
              <List dense>
                {photo.comments?.map((comment) => (
                  <React.Fragment key={comment._id}>
                    <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                      <ListItemText
                        primary={comment.comment}
                        secondary={
                          <Typography variant="body2">
                            By{" "}
                            <Link
                              to={`/users/${comment.user?._id}`}
                              style={{ fontWeight: "bold" }}
                            >
                              {comment.user?.first_name}{" "}
                              {comment.user?.last_name}
                            </Link>{" "}
                            • {new Date(comment.date_time).toLocaleString()}
                          </Typography>
                        }
                      />
                      {comment.user?._id === currentUserId && (
                        <Box>
                          <Button
                            size="small"
                            onClick={() => {
                              setEditingComment(comment);
                              setEditCommentText(comment.comment);
                            }}
                          >
                            Edit
                          </Button>
                          <Button
                            size="small"
                            color="error"
                            onClick={() =>
                              handleDeleteComment(photo._id, comment._id)
                            }
                          >
                            Delete
                          </Button>
                        </Box>
                      )}
                    </ListItem>
                    <Divider />
                  </React.Fragment>
                ))}
              </List>

              <Box mt={3} display="flex" gap={1}>
                <TextField
                  fullWidth
                  variant="outlined"
                  size="small"
                  placeholder="Add a comment..."
                  value={commentTexts[photo._id] || ""}
                  onChange={(e) =>
                    setCommentTexts({
                      ...commentTexts,
                      [photo._id]: e.target.value,
                    })
                  }
                />
                <Button
                  variant="contained"
                  onClick={() => handleCommentSubmit(photo._id)}
                >
                  Post
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography variant="h6" sx={{ textAlign: "center", mt: 5 }}>
          No photos found or loading error...
        </Typography>
      )}

      {/* DIALOGS giữ nguyên phần Edit và Xem ảnh lớn */}
      <Dialog open={!!editingComment} onClose={() => setEditingComment(null)}>
        <DialogTitle>Update Comment</DialogTitle>
        <DialogActions sx={{ flexDirection: "column", p: 2 }}>
          <TextField
            fullWidth
            multiline
            rows={3}
            value={editCommentText}
            onChange={(e) => setEditCommentText(e.target.value)}
          />
          <Box
            mt={2}
            width="100%"
            display="flex"
            justifyContent="flex-end"
            gap={1}
          >
            <Button onClick={() => setEditingComment(null)}>Cancel</Button>
            <Button
              variant="contained"
              onClick={() => {
                const pId = photos.find((p) =>
                  p.comments?.some((c) => c._id === editingComment._id)
                )?._id;
                if (pId) handleUpdateComment(pId);
              }}
            >
              Update
            </Button>
          </Box>
        </DialogActions>
      </Dialog>

      <Dialog
        open={!!viewingPhoto}
        onClose={() => setViewingPhoto(null)}
        maxWidth="lg"
      >
        {viewingPhoto && (
          <img
            src={`${backendUrl}/images/${viewingPhoto.file_name}`}
            style={{ width: "100%" }}
            alt="FullView"
          />
        )}
      </Dialog>
    </Box>
  );
}

export default UserPhotos;

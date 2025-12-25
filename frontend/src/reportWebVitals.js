const reportWebVitals = onPerfEntry => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
































// Chào Phi! Để thực hiện chức năng Đổi mật khẩu, Phi cần cập nhật code ở cả Backend để xử lý dữ liệu và Frontend để tạo giao diện.

// Dưới đây là mã nguồn chi tiết để Phi thêm vào đồ án của mình:

// 📂 1. Cập nhật Backend: backend/routes/UserRouter.js
// Phi hãy tìm đến cuối file UserRouter.js (trước dòng module.exports) và thêm Route sau. Route này sử dụng requireAuth để đảm bảo tính an toàn hệ thống.

// JavaScript

// // POST /api/user/change-password - Đổi mật khẩu người dùng
// router.post("/change-password", requireAuth, async (req, res) => {
//   const { oldPassword, newPassword } = req.body;
//   const userId = req.user_id; // Lấy từ middleware requireAuth

//   try {
//     const user = await User.findById(userId);
//     if (!user) {
//       return res.status(404).json({ error: "Người dùng không tồn tại" });
//     }

//     // 1. Kiểm tra mật khẩu cũ (Lưu ý: Nếu Phi dùng Bcrypt thì dùng bcrypt.compare)
//     if (user.password !== oldPassword) {
//       return res.status(400).json({ error: "Mật khẩu cũ không chính xác" });
//     }

//     // 2. Cập nhật mật khẩu mới
//     user.password = password; // Gán mật khẩu mới
//     await user.save();

//     res.status(200).json({ message: "Đổi mật khẩu thành công" });
//   } catch (error) {
//     console.error("Change Password Error:", error);
//     res.status(500).json({ error: "Lỗi hệ thống khi đổi mật khẩu" });
//   }
// });
// 📂 2. Cập nhật Frontend: frontend/src/components/UserDetail/index.jsx
// Phi cần thêm một Dialog mới và logic gọi API. Đoạn code dưới đây tích hợp nút "Change Password" vào giao diện hiện tại của Phi.

// JavaScript

// // Thêm vào trong component UserDetail
// function UserDetail() {
//   // ... (giữ nguyên các state cũ)
//   const [openPassDialog, setOpenPassDialog] = useState(false);
//   const [passData, setPassData] = useState({
//     oldPassword: "",
//     newPassword: "",
//     confirmPassword: ""
//   });

//   const handleChangePassword = async () => {
//     // Kiểm tra khớp mật khẩu mới
//     if (passData.newPassword !== passData.confirmPassword) {
//       alert("Mật khẩu mới không khớp!");
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch(`${backendUrl}/api/user/change-password`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           oldPassword: passData.oldPassword,
//           newPassword: passData.newPassword
//         }),
//         credentials: "include", // Quan trọng để tránh lỗi CORS
//       });

//       const result = await response.json();
//       if (response.ok) {
//         alert("Đổi mật khẩu thành công!");
//         setOpenPassDialog(false);
//         setPassData({ oldPassword: "", newPassword: "", confirmPassword: "" });
//       } else {
//         alert(result.error || "Có lỗi xảy ra");
//       }
//     } catch (error) {
//       console.error("Error:", error);
//     }
//   };

//   return (
//     <Paper style={{ padding: 16 }}>
//       {/* ... (giữ nguyên code cũ) */}
      
//       {/* NÚT ĐỔI MẬT KHẨU (Chỉ hiện nếu là chủ tài khoản) */}
//       {userId === currentUserId && (
//         <Button 
//           variant="contained" 
//           color="secondary" 
//           sx={{ mt: 2, ml: 2 }} 
//           onClick={() => setOpenPassDialog(true)}
//         >
//           Change Password
//         </Button>
//       )}

//       {/* DIALOG ĐỔI MẬT KHẨU */}
//       <Dialog open={openPassDialog} onClose={() => setOpenPassDialog(false)}>
//         <DialogTitle>Change Your Password</DialogTitle>
//         <DialogContent>
//           <TextField
//             fullWidth type="password" label="Old Password" margin="normal"
//             value={passData.oldPassword}
//             onChange={(e) => setPassData({...passData, oldPassword: e.target.value})}
//           />
//           <TextField
//             fullWidth type="password" label="New Password" margin="normal"
//             value={passData.newPassword}
//             onChange={(e) => setPassData({...passData, newPassword: e.target.value})}
//           />
//           <TextField
//             fullWidth type="password" label="Confirm New Password" margin="normal"
//             value={passData.confirmPassword}
//             onChange={(e) => setPassData({...passData, confirmPassword: e.target.value})}
//           />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenPassDialog(false)}>Cancel</Button>
//           <Button variant="contained" onClick={handleChangePassword}>Update Password</Button>
//         </DialogActions>
//       </Dialog>
//     </Paper>
//   );
// }
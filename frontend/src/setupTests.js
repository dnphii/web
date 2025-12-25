// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';


// import React, { useState, useEffect } from "react";
// import {
//   Divider,
//   List,
//   ListItem,
//   ListItemText,
//   TextField,
//   Box,
//   Typography,
// } from "@mui/material";
// import { Link } from "react-router-dom";
// import fetchModel from "../../lib/fetchModelData";

// import "./styles.css";

// /**
//  * Define UserList, a React component of Project 4.
//  */
// function UserList() {
//   const [users, setUsers] = useState([]);

//   // --- THÊM: State để lưu từ khóa tìm kiếm của người dùng ---
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     const fetchData = async () => {
//       const data = await fetchModel("/user/list");
//       // Note: Luôn kiểm tra Array.isArray để tránh lỗi .map nếu API lỗi
//       setUsers(Array.isArray(data) ? data : []);
//     };
//     fetchData();
//   }, []);

//   // --- THÊM: Logic lọc danh sách người dùng dựa trên tên ---
//   // Chuyển cả tên và từ khóa về chữ thường (toLowerCase) để tìm kiếm chính xác
//   const filteredUsers = users.filter((user) => {
//     const fullName = `${user.first_name} ${user.last_name}`.toLowerCase();
//     return fullName.includes(searchTerm.toLowerCase());
//   });

//   return (
//     <div>
//       {/* --- THÊM: Ô nhập liệu tìm kiếm --- */}
//       <Box sx={{ p: 2, pb: 1 }}>
//         <TextField
//           fullWidth
//           size="small"
//           label="Search users..."
//           variant="outlined"
//           placeholder="Enter name to find..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)} // Cập nhật từ khóa khi gõ
//         />
//       </Box>

//       <List component="nav">
//         {/* --- SỬA: Map qua danh sách đã lọc (filteredUsers) thay vì users gốc --- */}
//         {filteredUsers.length > 0 ? (
//           filteredUsers.map((item) => (
//             <React.Fragment key={item._id}>
//               <ListItem button component={Link} to={`/users/${item._id}`}>
//                 <ListItemText
//                   primary={`${item.first_name} ${item.last_name}`}
//                   secondary={`${item.photo_count || 0} photos • ${
//                     item.comment_count || 0
//                   } comments`}
//                 />
//               </ListItem>
//               <Divider />
//             </React.Fragment>
//           ))
//         ) : (
//           // Hiển thị thông báo nếu không có kết quả tìm kiếm nào khớp
//           <Typography
//             variant="body2"
//             sx={{ p: 2, textAlign: "center", color: "gray" }}
//           >
//             No users match your search.
//           </Typography>
//         )}
//       </List>
//     </div>
//   );
// }

// export default UserList;




// GET /api/user/search?q=... - Tìm kiếm người dùng theo tên
// router.get("/search", requireAuth, async (req, res) => {
//   const query = req.query.q; // Lấy từ khóa từ URL

//   if (!query || query.trim() === "") {
//     return res.status(200).json([]);
//   }

//   try {
//     // Tìm trong cả first_name và last_name, không phân biệt hoa thường ('i')
//     const users = await User.find({
//       $or: [
//         { first_name: { $regex: query, $options: "i" } },
//         { last_name: { $regex: query, $options: "i" } },
//       ],
//     })
//       .select("_id first_name last_name")
//       .limit(10); // Giới hạn 10 kết quả cho nhanh

//     res.status(200).json(users);
//   } catch (error) {
//     res.status(400).json({ error: "Lỗi khi tìm kiếm" });
//   }
// });

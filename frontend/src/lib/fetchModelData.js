// Tự động lấy hostname hiện tại (ví dụ: sfq8ch-3000.csb.app)
const currentHost = window.location.hostname;
// Đổi cổng -3000/-3001 sang -8081 của Backend
const backendHost = currentHost
  .replace("-3000", "-8081")
  .replace("-3001", "-8081");

// Export backendUrl để các file khác dùng cho ảnh và upload
export const backendUrl = `https://${backendHost}`;

async function fetchModel(url) {
  const token = localStorage.getItem("token"); // Lấy vé thông hành

  // Gọi tới URL động kèm tiền tố /api
  const response = await fetch(`${backendUrl}/api${url}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login-register";
    return null;
  }
  return await response.json();
}

export default fetchModel;

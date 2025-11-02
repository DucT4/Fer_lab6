# 🌸 Orchids Management - Lab 6 FER

Ứng dụng quản lý Orchids sử dụng React + Vite, tích hợp với MockAPI để thực hiện các thao tác CRUD.

## ✨ Tính năng

- ✅ Xem danh sách tất cả các loại hoa lan
- ✅ Xem chi tiết từng loại hoa lan
- ✅ Đăng nhập Admin
- ✅ Thêm, sửa, xóa hoa lan (yêu cầu đăng nhập)
- ✅ Giao diện đẹp mắt với Bootstrap
- ✅ Responsive design
- ✅ Fetch API để giao tiếp với RESTful API

## 🚀 Hướng dẫn cài đặt

### Bước 1: Cài đặt dependencies

```bash
npm install
```

### Bước 2: Tạo MockAPI

1. Truy cập: https://mockapi.io
2. Đăng ký/Đăng nhập tài khoản
3. Tạo project mới (ví dụ: "orchids")
4. Tạo resource "orchids" với các fields:
   - **id** (auto-generated)
   - **name** (string) - Tên hoa lan
   - **origin** (string) - Nguồn gốc
   - **category** (string) - Danh mục
   - **price** (number) - Giá
   - **image** (string) - URL hình ảnh
   - **description** (string) - Mô tả
   - **isSpecial** (boolean) - Đặc biệt hay không

5. Thêm một số dữ liệu mẫu:

```json
{
  "name": "Phalaenopsis",
  "origin": "Southeast Asia",
  "category": "Moth Orchid",
  "price": 45.99,
  "image": "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?w=500",
  "description": "Beautiful moth orchid with elegant white petals",
  "isSpecial": true
}
```

### Bước 3: Cập nhật API URL

Mở file `src/services/api.js` và thay đổi `API_BASE_URL`:

```javascript
const API_BASE_URL = 'https://YOUR_PROJECT_ID.mockapi.io';
```

Thay `YOUR_PROJECT_ID` bằng ID project của bạn từ MockAPI.

### Bước 4: Chạy ứng dụng

```bash
npm run dev
```

Ứng dụng sẽ chạy tại: http://localhost:5173

## 🔐 Đăng nhập Admin

- **Username:** admin
- **Password:** admin123

## 📁 Cấu trúc dự án

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar
│   ├── OrchidCard.jsx      # Card hiển thị orchid
│   └── OrchidForm.jsx      # Form thêm/sửa orchid
├── pages/
│   ├── Home.jsx            # Trang chủ - danh sách orchids
│   ├── Detail.jsx          # Trang chi tiết orchid
│   ├── About.jsx           # Trang giới thiệu
│   ├── Contact.jsx         # Trang liên hệ
│   ├── Login.jsx           # Trang đăng nhập
│   └── Dashboard.jsx       # Trang quản lý (CRUD)
├── services/
│   └── api.js              # API services
├── App.jsx                 # Main app component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🛠️ Technologies

- **React 19** - UI Library
- **React Router DOM** - Routing
- **React Bootstrap** - UI Components
- **Vite** - Build tool
- **Fetch API** - HTTP requests
- **MockAPI** - Mock REST API

## 📝 API Endpoints

Ứng dụng sử dụng các endpoints sau:

- `GET /orchids` - Lấy danh sách tất cả orchids
- `GET /orchids/:id` - Lấy chi tiết một orchid
- `POST /orchids` - Tạo orchid mới
- `PUT /orchids/:id` - Cập nhật orchid
- `DELETE /orchids/:id` - Xóa orchid

## 🎨 Giao diện

### Trang chủ (Home)
- Hiển thị danh sách các loại hoa lan dạng grid
- Mỗi card hiển thị: hình ảnh, tên, giá, origin, category
- Click để xem chi tiết

### Trang chi tiết (Detail)
- Hiển thị thông tin đầy đủ về hoa lan
- Hình ảnh lớn, mô tả chi tiết
- Nút "Add to Cart" và "Add to Wishlist"

### Dashboard (Admin)
- Bảng quản lý danh sách hoa lan
- Chức năng thêm, sửa, xóa
- Modal form để tạo/chỉnh sửa

## 🔧 Customization

### Thay đổi màu sắc
Chỉnh sửa file `src/index.css`:

```css
:root {
  --primary-color: #0d6efd;
  --secondary-color: #6c757d;
  --success-color: #198754;
  --danger-color: #dc3545;
}
```

### Thêm fields mới cho Orchid
1. Cập nhật MockAPI schema
2. Cập nhật `OrchidForm.jsx`
3. Cập nhật `OrchidCard.jsx` và `Detail.jsx`

## 📱 Responsive Design

Ứng dụng được tối ưu hóa cho các thiết bị:
- 📱 Mobile (< 768px)
- 💻 Tablet (768px - 1024px)
- 🖥️ Desktop (> 1024px)

## 🐛 Troubleshooting

### Lỗi CORS
Nếu gặp lỗi CORS, đảm bảo:
- API URL đúng
- MockAPI đã được tạo và public

### Dữ liệu không hiển thị
- Kiểm tra Console trong DevTools
- Xác nhận API URL trong `api.js`
- Kiểm tra network tab để xem response

## 📚 Tài liệu tham khảo

- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [React Bootstrap](https://react-bootstrap.github.io)
- [MockAPI](https://mockapi.io/docs)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

## 👨‍💻 Author

Lab 6 - Frontend with React

## 📄 License

MIT License

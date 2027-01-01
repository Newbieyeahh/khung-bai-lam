# WeatherApp (Khung cơ bản cho người mới)

Dự án mẫu **Tra cứu thời tiết & Dự báo đa thành phố** sử dụng **HTML, CSS, JS thuần** và **Bootstrap 5**.

## Cấu trúc thư mục

```text
weather-app/
├── index.html          # Thời tiết vị trí hiện tại
├── login.html          # Đăng nhập
├── register.html       # Đăng ký
├── search.html         # Tra cứu theo thành phố / quốc gia
├── forecast.html       # Dự báo chi tiết 5 ngày
├── saved-cities.html   # Danh sách địa điểm đã lưu
├── compare.html        # So sánh thời tiết 2 thành phố
├── alerts.html         # Ghi chú & Cảnh báo thời tiết cá nhân
├── profile.html        # Đổi đơn vị °C/°F & Hồ sơ
├── css/
│   └── style.css       # CSS tùy chỉnh nhẹ nhàng
├── components/         # Các phần giao diện tái sử dụng nhiều lần
│   ├── navbar.js       # Thanh điều hướng dùng chung
│   ├── footer.js       # Chân trang dùng chung
│   └── weather-card.js # Thẻ hiển thị thời tiết dùng chung
└── js/
    ├── config.js       # Chứa API Key OpenWeatherMap & cấu hình Firebase
    ├── api.js          # Hàm gọi Weather API (có sẵn dữ liệu mẫu để test ngay)
    ├── storage.js      # Lưu tạm bằng localStorage (sau này thay bằng Firebase)
    ├── main.js         # Hàm tiện ích (đổi °C/°F, lấy icon)
    └── pages/          # Logic JS riêng cho từng trang HTML
        ├── index.js
        ├── login.js
        ├── register.js
        ├── search.js
        ├── forecast.js
        ├── saved-cities.js
        ├── compare.js
        ├── alerts.js
        └── profile.js
```

## Cách chạy thử ngay
Chỉ cần mở file `index.html` bằng trình duyệt (hoặc dùng Live Server trong VS Code).  
Hiện tại `APP_CONFIG.USE_MOCK_DATA = true` trong `js/config.js` nên ứng dụng chạy mượt với dữ liệu mẫu.

## Cách gắn API thật
1. Đăng ký tài khoản miễn phí tại https://openweathermap.org/api và lấy API key.
2. Mở `js/config.js`, dán key vào `WEATHER_API_KEY` và đổi `USE_MOCK_DATA` thành `false`.
3. Khi sẵn sàng dùng Firebase, điền `FIREBASE_CONFIG` và thay các hàm trong `js/storage.js` bằng Firebase Auth / Firestore.

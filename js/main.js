// Các hàm tiện ích dùng chung

// Đổi nhiệt độ hiển thị theo đơn vị người dùng chọn (°C hoặc °F)
function formatTemp(tempC) {
  const unit = getUnit();
  if (unit === "imperial") {
    const tempF = Math.round((tempC * 9) / 5 + 32);
    return `${tempF}°F`;
  }
  return `${Math.round(tempC)}°C`;
}

// Lấy link icon thời tiết từ OpenWeatherMap
function getWeatherIconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

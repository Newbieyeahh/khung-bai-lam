// Các hàm gọi Weather API (OpenWeatherMap)
// Có sẵn dữ liệu mẫu (mock) để bạn chạy thử giao diện ngay lập tức

const MOCK_CITIES = {
  "ha noi": {
    name: "Hà Nội",
    country: "VN",
    temp: 28,
    feels_like: 30,
    humidity: 72,
    wind: 3.5,
    description: "Mây rải rác",
    icon: "03d"
  },
  "ho chi minh": {
    name: "TP. Hồ Chí Minh",
    country: "VN",
    temp: 33,
    feels_like: 37,
    humidity: 68,
    wind: 4.1,
    description: "Nắng nhẹ",
    icon: "01d"
  },
  "da nang": {
    name: "Đà Nẵng",
    country: "VN",
    temp: 30,
    feels_like: 32,
    humidity: 75,
    wind: 5.0,
    description: "Có mây",
    icon: "02d"
  },
  "da lat": {
    name: "Đà Lạt",
    country: "VN",
    temp: 19,
    feels_like: 19,
    humidity: 82,
    wind: 2.3,
    description: "Mưa nhẹ",
    icon: "10d"
  }
};

function getMockWeather(cityName) {
  const key = (cityName || "ha noi").toLowerCase().trim();
  const found = MOCK_CITIES[key];
  if (found) return { ...found };

  return {
    name: cityName || "Hà Nội",
    country: "VN",
    temp: 27,
    feels_like: 29,
    humidity: 70,
    wind: 3.2,
    description: "Trời quang (dữ liệu mẫu)",
    icon: "01d"
  };
}

// Lấy thời tiết hiện tại theo tên thành phố
async function fetchWeatherByCity(cityName) {
  if (APP_CONFIG.USE_MOCK_DATA || APP_CONFIG.WEATHER_API_KEY === "YOUR_OPENWEATHERMAP_API_KEY") {
    return getMockWeather(cityName);
  }

  const unit = getUnit();
  const url = `${APP_CONFIG.WEATHER_BASE_URL}/weather?q=${encodeURIComponent(cityName)}&units=${unit}&lang=${APP_CONFIG.LANG}&appid=${APP_CONFIG.WEATHER_API_KEY}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Không tìm thấy thành phố hoặc API key chưa đúng.");
  }

  const data = await response.json();
  return {
    name: data.name,
    country: data.sys.country,
    temp: Math.round(data.main.temp),
    feels_like: Math.round(data.main.feels_like),
    humidity: data.main.humidity,
    wind: data.wind.speed,
    description: data.weather[0].description,
    icon: data.weather[0].icon
  };
}

// Lấy dự báo 5 ngày (dữ liệu mẫu cho khung cơ bản)
function getMockForecast5Days() {
  const days = ["Hôm nay", "Ngày mai", "Ngày kia", "Thứ 5", "Thứ 6"];
  const icons = ["01d", "02d", "10d", "03d", "01d"];
  const descs = ["Nắng đẹp", "Ít mây", "Mưa rào", "Nhiều mây", "Nắng nhẹ"];
  const temps = [29, 28, 25, 27, 30];

  return days.map((day, index) => ({
    day,
    icon: icons[index],
    description: descs[index],
    temp: temps[index],
    humidity: 65 + index * 3
  }));
}

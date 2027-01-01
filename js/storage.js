// File lưu trữ tạm bằng localStorage (giúp người mới chạy ngay chưa cần cài Firebase)
// Sau này bạn có thể thay các hàm bên dưới bằng Firestore / Firebase Auth

const STORAGE_KEYS = {
  SAVED_CITIES: "weather_saved_cities",
  ALERTS: "weather_alerts",
  UNIT: "weather_unit",
  USER: "weather_user"
};

function getSavedCities() {
  const data = localStorage.getItem(STORAGE_KEYS.SAVED_CITIES);
  if (data) return JSON.parse(data);
  return ["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng"];
}

function addSavedCity(cityName) {
  const cities = getSavedCities();
  const cleanName = cityName.trim();
  if (!cleanName) return false;
  if (!cities.includes(cleanName)) {
    cities.push(cleanName);
    localStorage.setItem(STORAGE_KEYS.SAVED_CITIES, JSON.stringify(cities));
    return true;
  }
  return false;
}

function removeSavedCity(cityName) {
  const cities = getSavedCities().filter((city) => city !== cityName);
  localStorage.setItem(STORAGE_KEYS.SAVED_CITIES, JSON.stringify(cities));
}

function getAlerts() {
  const data = localStorage.getItem(STORAGE_KEYS.ALERTS);
  if (data) return JSON.parse(data);
  return [
    { id: 1, city: "Hà Nội", note: "Mang theo ô khi đi làm buổi sáng" }
  ];
}

function saveAlerts(alerts) {
  localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(alerts));
}

function getUnit() {
  return localStorage.getItem(STORAGE_KEYS.UNIT) || "metric"; // metric = °C, imperial = °F
}

function setUnit(unit) {
  localStorage.setItem(STORAGE_KEYS.UNIT, unit);
}

function getCurrentUser() {
  const data = localStorage.getItem(STORAGE_KEYS.USER);
  return data ? JSON.parse(data) : null;
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.USER);
  }
}

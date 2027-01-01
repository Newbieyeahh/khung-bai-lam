// File cấu hình chung cho ứng dụng
// Người mới: thay API_KEY bằng key thật từ https://openweathermap.org/api

const APP_CONFIG = {
  WEATHER_API_KEY: "YOUR_OPENWEATHERMAP_API_KEY",
  WEATHER_BASE_URL: "https://api.openweathermap.org/data/2.5",
  LANG: "vi",
  // Đổi thành false khi bạn đã điền WEATHER_API_KEY thật
  USE_MOCK_DATA: true,

  // Cấu hình Firebase (copy từ Firebase Console -> Project Settings)
  FIREBASE_CONFIG: {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  }
};

renderNavbar("register");
renderFooter();

document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  // Lưu tạm user vào localStorage (sau này thay bằng Firebase Auth)
  setCurrentUser({ name, email });
  alert("Đăng ký thành công!");
  window.location.href = "index.html";
});

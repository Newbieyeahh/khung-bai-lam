renderNavbar("login");
renderFooter();

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  // Lưu tạm user vào localStorage (sau này thay bằng Firebase Auth)
  const name = email.split("@")[0];
  setCurrentUser({ name, email });
  window.location.href = "index.html";
});

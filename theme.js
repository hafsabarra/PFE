function toggleTheme() {
  const body = document.body;
  const isDark = body.classList.toggle("dark");

  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateIcons(isDark);
}

function updateIcons(isDark){
  const sun  = document.getElementById("sun");
  const moon = document.getElementById("moon");

  if(!sun || !moon) return;

  sun.style.display  = isDark ? "none" : "block";
  moon.style.display = isDark ? "block" : "none";
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  const isDark = savedTheme === "dark";

  document.body.classList.toggle("dark", isDark);
  updateIcons(isDark);
});
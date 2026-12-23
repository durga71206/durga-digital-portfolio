const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#nav a[href^='#']");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach(section => { if (window.scrollY >= section.offsetTop - 160) current = section.id; });
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
});
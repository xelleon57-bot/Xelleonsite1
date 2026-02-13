const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const menuItems = document.querySelectorAll("nav li");
hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});
menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    navMenu.classList.remove("show");
    const target = item.dataset.target;
    if (!target) return;
    document.getElementById(target).scrollIntoView({ behavior: "smooth" });
    menuItems.forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
  });
});
const reveals = document.querySelectorAll(".reveal");
function reveal() {
  reveals.forEach((r) => {
    const top = r.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) r.classList.add("active");
  });
}
window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);
const texts = [
  "Jasa Pembuatan Website",
  "Website Landing Page",
  "Website Portfolio",
  "Website Company Profile",
];
const typing = document.getElementById("typing");
let i = 0,
  j = 0,
  del = false;
function loop() {
  typing.textContent = texts[i].slice(0, del ? j-- : ++j);
  if (!del && j === texts[i].length) setTimeout(() => (del = true), 1200);
  if (del && j === 0) {
    del = false;
    i = (i + 1) % texts.length;
  }
  setTimeout(loop, del ? 40 : 80);
}
loop();

/* ================= ELEMENT ================= */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

/* ================= NAVBAR ================= */

/* Toggle menu (mobile) */
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });
}

/* Tutup menu saat link diklik */
const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

/* ================= PROJECT SLIDER ================= */
const projectSlider = document.getElementById("projectSlider");
const prevBtn = document.querySelector(".project-nav.prev");
const nextBtn = document.querySelector(".project-nav.next");

/* Tombol geser slider */
if (projectSlider && prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    projectSlider.scrollBy({
      left: -320,
      behavior: "smooth"
    });
  });

  nextBtn.addEventListener("click", () => {
    projectSlider.scrollBy({
      left: 320,
      behavior: "smooth"
    });
  });
}
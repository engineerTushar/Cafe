// PAGE LOADER
window.addEventListener("load", () => {
  const loader = document.querySelector(".page-loader");
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 800);
});

// NAV TOGGLE (MOBILE)
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// SIMPLE PARALLAX FOR HERO BACKGROUND
const hero = document.querySelector(".hero");
window.addEventListener("scroll", () => {
  const offset = window.scrollY;
  if (hero) {
    hero.style.backgroundPositionY = `${offset * 0.3}px`;
  }
});

// SCROLL-BASED REVEAL ANIMATIONS (re-trigger on every scroll)
const animatedElements = document.querySelectorAll(".scroll-animate");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  },
  {
    threshold: 0.2
  }
);

animatedElements.forEach((el) => observer.observe(el));


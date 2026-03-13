const progressBar = document.querySelector(".scroll-progress-bar");
const navLinks = [...document.querySelectorAll(".nav-links a")];
const revealItems = [...document.querySelectorAll(".reveal")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }
}

function updateActiveNav() {
  const offset = window.scrollY + window.innerHeight * 0.25;
  let activeId = "";

  for (const section of sections) {
    if (section.offsetTop <= offset) {
      activeId = `#${section.id}`;
    }
  }

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === activeId;
    link.classList.toggle("is-active", isActive);
  });
}

function onScroll() {
  updateScrollProgress();
  updateActiveNav();
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("load", onScroll);

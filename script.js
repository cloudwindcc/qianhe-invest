const header = document.querySelector("[data-header]");
const menuPanel = document.querySelector("[data-menu-panel]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menuClose = document.querySelector("[data-menu-close]");
const sectionCounter = document.querySelector("[data-current-section]");
const sections = document.querySelectorAll("[data-section-index]");
const navLinks = document.querySelectorAll(".desktop-nav a, .menu-panel a");
const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

if (window.lucide) {
  window.lucide.createIcons();
}

const setHeaderState = () => {
  header.classList.toggle("is-solid", window.scrollY > 24);
};

const closeMenu = () => {
  document.body.classList.remove("menu-open");
  menuPanel.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
};

const openMenu = () => {
  document.body.classList.add("menu-open");
  menuPanel.classList.add("is-open");
  menuToggle.setAttribute("aria-expanded", "true");
};

menuToggle.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
menuPanel.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    closeMenu();
  }
});

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const index = entry.target.dataset.sectionIndex;
      sectionCounter.textContent = index;
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isActive);
      });
    });
  },
  {
    rootMargin: "-40% 0px -50% 0px",
    threshold: 0,
  }
);

sections.forEach((section) => sectionObserver.observe(section));

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "信息已记录在页面原型中。上线时可接入企业邮箱或CRM。";
  contactForm.reset();
});

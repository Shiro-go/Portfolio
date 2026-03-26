document.body.classList.add("js-ready");

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const yearTarget = document.getElementById("year");
const reveals = document.querySelectorAll(".reveal");
const heroCard = document.querySelector(".hero-card");

if (yearTarget) {
  yearTarget.textContent = new Date().getFullYear();
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  reveals.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;
    observer.observe(item);
  });
} else {
  reveals.forEach((item) => item.classList.add("visible"));
}

if (heroCard) {
  window.addEventListener("mousemove", (event) => {
    if (window.innerWidth < 900) return;

    const rect = heroCard.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (x < 0 || x > rect.width || y < 0 || y > rect.height) {
      heroCard.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
      return;
    }

    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = (((y / rect.height) - 0.5) * -8);

    heroCard.style.transform =
      `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  heroCard.addEventListener("mouseleave", () => {
    heroCard.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  });
}
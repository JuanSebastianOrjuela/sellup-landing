
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const nav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".main-nav a");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav?.classList.remove("open");
    });
  });

  document.querySelectorAll(".solution-card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("is-open"));
  });

  const whatsappNumbers = ["573506708941", "573195461334"];
  document.querySelectorAll('a[href*="wa.me/"]').forEach((link) => {
    link.addEventListener("click", () => {
      const randomNumber = whatsappNumbers[Math.floor(Math.random() * whatsappNumbers.length)];
      const nextUrl = new URL(`https://wa.me/${randomNumber}`);
      const originalUrl = new URL(link.href);

      if (originalUrl.searchParams.has("text")) {
        nextUrl.searchParams.set("text", originalUrl.searchParams.get("text"));
      }

      link.href = nextUrl.toString();
    });
  });

  const heroVisual = document.querySelector(".hero-visual");
  if (heroVisual && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let rafId = null;

    const animateVisual = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const offset = Math.min(30, scrollY * 0.05);
      heroVisual.style.transform = `translateY(${offset * -0.65}px)`;
      rafId = null;
    };

    window.addEventListener("scroll", () => {
      if (!rafId) {
        rafId = requestAnimationFrame(animateVisual);
      }
    }, { passive: true });

    animateVisual();
  }
});


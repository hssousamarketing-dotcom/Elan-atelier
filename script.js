// CONFIGURAÇÃO: substitua pelo número real da clínica, com código do país e DDD.
const WHATSAPP_NUMBER = "5561999999999";

function openWhatsApp(message = "Olá! Conheci a Élan Atelier pelo site e gostaria de agendar uma avaliação.") {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// Menu mobile acessível
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

function closeMenu() {
  menuToggle?.setAttribute("aria-expanded", "false");
  mainNav?.classList.remove("open");
}
menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mainNav.classList.toggle("open", !isOpen);
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});

// CTAs para WhatsApp
document.querySelectorAll("[data-whatsapp]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openWhatsApp();
  });
});
document.querySelectorAll("[data-treatment]").forEach(link => {
  link.addEventListener("click", () => {
    const treatment = link.dataset.treatment;
    openWhatsApp(`Olá! Gostaria de saber mais sobre ${treatment} e agendar uma avaliação.`);
  });
});

// Animações de entrada com respeito à preferência de movimento reduzido
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("visible"));
}

// Fallback para imagens indisponíveis
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.style.opacity = "0";
    img.alt = "Imagem indisponível";
  }, { once: true });
});

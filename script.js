// Personalize estes dados antes de publicar o site.
const WHATSAPP_NUMBER = "5532988627699"; // Ingrid Nascimento: 55 + DDD + telefone

// Links antigos compartilhados com #diferenciais devem abrir na apresentação do site.
if (window.location.hash === "#diferenciais") {
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  window.scrollTo(0, 0);
}

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Todos os botões/links de WhatsApp usam o número acima e, se houver, a mensagem em data-whats.
document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
  const message = link.dataset.whats;
  link.href = `https://wa.me/${WHATSAPP_NUMBER}` + (message ? `?text=${encodeURIComponent(message)}` : "");
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// Sombra sutil no cabeçalho ao rolar a página.
const header = document.querySelector(".header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Entrada suave dos elementos (desativada se o usuário preferir menos movimento).
const revealItems = document.querySelectorAll(".service-card, .steps > div, .principle-list > div, .about-media, .contact-form");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => { item.classList.add("js-reveal"); observer.observe(item); });
}

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const feedback = document.getElementById("formFeedback");

  if (WHATSAPP_NUMBER === "5500000000000") {
    feedback.textContent = "Antes de publicar, configure o número de WhatsApp no arquivo script.js.";
    return;
  }

  const details = [
    name && `Nome: ${name}`,
    email && `E-mail: ${email}`,
    service && `Servico: ${service}`,
    message && `Mensagem: ${message}`
  ].filter(Boolean);
  const text = ["Ola! Gostaria de solicitar um contato.", ...details].join(String.fromCharCode(10));
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// IMPORTANT: Replace this with the client's WhatsApp number in international format.
// India example: 919876543210 (country code 91, no +, spaces or leading 0)
const WHATSAPP_NUMBER = "919790441559";

function openWhatsApp(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (!number || number === "919790441559") {
    // The number shown here was visible in the supplied Instagram screenshot.
    // Confirm with the client before publishing.
  }
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp(link.dataset.whatsapp);
  });
});

document.querySelectorAll(".quick-order").forEach((button) => {
  button.addEventListener("click", () => {
    openWhatsApp(`Hello KB Enterprises, I am interested in ${button.dataset.product}. Please share the price and details.`);
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    productCards.forEach((card) => {
      card.hidden = filter !== "All" && card.dataset.category !== filter;
    });
  });
});

document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const filter = link.dataset.filterLink;
    const matchingButton = document.querySelector(`.filter-btn[data-filter="${filter}"]`);
    if (matchingButton) {
      filterButtons.forEach((item) => item.classList.remove("active"));
      matchingButton.classList.add("active");
      productCards.forEach((card) => {
        card.hidden = card.dataset.category !== filter;
      });
    }
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("open", !isOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});

const serviceSelect = document.querySelector("#service-select");
document.querySelectorAll(".service-item").forEach((item) => {
  item.addEventListener("click", () => {
    serviceSelect.value = item.dataset.service;
    document.querySelector("#appointment").scrollIntoView({ behavior: "smooth" });
    serviceSelect.focus({ preventScroll: true });
  });
});

const bookingDate = document.querySelector("#booking-date");
const localToday = new Date();
const localDate = new Date(localToday.getTime() - localToday.getTimezoneOffset() * 60000)
  .toISOString()
  .split("T")[0];
bookingDate.min = localDate;

document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const name = form.elements.name.value.trim();
  const service = form.elements.service.value;
  const date = new Date(`${form.elements.date.value}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  document.querySelector("#form-message").textContent =
    `Thanks, ${name}! Your request for a ${service.toLowerCase()} on ${date} is ready. We’ll be in touch to confirm your chair.`;
  form.reset();
  bookingDate.min = localDate;
});

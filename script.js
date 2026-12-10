
// =================================
// SALON CONFIGURATION
// =================================

// Reference website ka WhatsApp number.
// Apne salon ka number yahan update karein.
const WHATSAPP_NUMBER = "919893954720";

// INTRO LOADER
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 1700);
});

// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// SET MINIMUM BOOKING DATE
const dateInput = document.getElementById("date");

const today = new Date();
const localDate = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localDate;

// SERVICE CARD CLICK
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const service = link.dataset.service;
    document.getElementById("service").value = service;
  });
});

// WHATSAPP BOOKING
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!bookingForm.reportValidity()) {
    return;
  }

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const message = document.getElementById("message").value.trim();

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  const bookingMessage = `
✨ *NEW SALON APPOINTMENT REQUEST* ✨

Hello! I want to book an appointment.

👤 *Customer Name:* ${name}
📱 *Phone:* ${phone}
💇 *Service:* ${service}
📅 *Date:* ${date}
🕒 *Preferred Time:* ${time}

📝 *Additional Message:*
${message || "No additional message"}

Please confirm availability and appointment details.

Thank you!
  `;

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(bookingMessage)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

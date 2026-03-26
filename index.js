// MENU TOGGLE
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// SCROLL ANIMATION
const elements = document.querySelectorAll(".about-container");

window.addEventListener("scroll", () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      el.classList.add("show");
    }
  });
});

// SMOOTH SCROLL
document.querySelectorAll("a").forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))?.scrollIntoView({
      behavior: "smooth"
    });
  });
});

// WhatsApp Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent normal form submission

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Your WhatsApp number
  const phoneNumber = "256726814113";

  // Construct message
  const text = `Hello! My name is ${name}. Email: ${email}. Message: ${message}`;

  // Encode message for URL
  const encodedText = encodeURIComponent(text);

  // Open WhatsApp chat
  window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, "_blank");
});
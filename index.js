// script.js - Interactive Features for Portfolio Website

document.addEventListener("DOMContentLoaded", function () {
  // Smooth Scroll for internal nav links
  document.querySelectorAll("nav a[href^='#']").forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Highlight active link on scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 80;
      const sectionHeight = section.offsetHeight;
      const id = section.getAttribute("id");
      const navLink = document.querySelector(`nav a[href="#${id}"]`);
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLink.classList.add("active");
      } else {
        navLink.classList.remove("active");
      }
    });
  });

  // Login form handling
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();

      if (email && phone) {
        document.getElementById("login").style.display = "none";
        document.getElementById("portfolio").style.display = "block";
        window.scrollTo(0, 0);
      } else {
        alert("Please fill in both email and phone.");
      }
    });
  }

  // Contact form handling (optional simulation)
  const contactForm = document.querySelector("#contact form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Message sent successfully! Thank you.");
      contactForm.reset();
    });
  }

  // Button ripple effect (visual feedback)
  document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", function (e) {
      const circle = document.createElement("span");
      circle.classList.add("ripple");
      this.appendChild(circle);

      const diameter = Math.max(this.clientWidth, this.clientHeight);
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.offsetX - diameter / 2}px`;
      circle.style.top = `${e.offsetY - diameter / 2}px`;

      setTimeout(() => circle.remove(), 600);
    });
  });
});
// =========================
// MOBILE MENU
// =========================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  if (navLinks.classList.contains("active")) {
    menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  } else {
    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  }
});

// Close menu after click

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});


// =========================
// TYPEWRITER EFFECT
// =========================

const typewriter = document.querySelector(".typewriter");

const words = [
  "Front-End Developer",
  "Web Designer",
  "React Developer",
  "UI Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

  const currentWord = words[wordIndex];

  if (!isDeleting) {

    typewriter.textContent =
      currentWord.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;

      setTimeout(typeEffect, 1500);
      return;
    }

  } else {

    typewriter.textContent =
      currentWord.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex++;

      if (wordIndex === words.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(typeEffect, isDeleting ? 70 : 120);
}

typeEffect();


// =========================
// CONTACT FORM
// =========================

const contactForm =
  document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

  e.preventDefault();

  alert("Message Sent Successfully ✅");

  contactForm.reset();
});


// =========================
// NAVBAR SHADOW ON SCROLL
// =========================

window.addEventListener("scroll", () => {

  const navbar =
    document.querySelector(".navbar");

  if (window.scrollY > 50) {

    navbar.style.boxShadow =
      "0 8px 25px rgba(0,0,0,0.12)";

  } else {

    navbar.style.boxShadow =
      "0 5px 20px rgba(0,0,0,0.08)";
  }
});


// =========================
// SCROLL ANIMATION
// =========================

const sections =
  document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  sections.forEach(section => {

    const sectionTop =
      section.getBoundingClientRect().top;

    const triggerPoint =
      window.innerHeight - 100;

    if (sectionTop < triggerPoint) {

      section.style.opacity = "1";
      section.style.transform = "translateY(0px)";
    }
  });
});


// Initial styles

sections.forEach(section => {

  section.style.opacity = "0";
  section.style.transform = "translateY(50px)";
  section.style.transition =
    "all 0.8s ease";
});


// =========================
// CURRENT YEAR FOOTER
// =========================

const footer =
  document.querySelector("footer p");

if (footer) {

  footer.innerHTML =
    `© ${new Date().getFullYear()} Taseen. All Rights Reserved.`;
}
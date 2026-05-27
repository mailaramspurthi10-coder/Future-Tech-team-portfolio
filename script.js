// Loader
window.addEventListener("load", () => {

  const loader = document.getElementById("loader");

  loader.style.opacity = "0";

  setTimeout(() => {
    loader.style.display = "none";
  }, 500);

});

// Mobile Menu
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Typed JS
new Typed("#typed", {
  strings: [
    "Developers",
    "Problem Solvers",
    "Creative Thinkers",
    "Future Engineers"
  ],
  typeSpeed:60,
  backSpeed:40,
  loop:true
});

// AOS
AOS.init({
  duration:1000,
  once:true
});

// Scroll Top
const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){
    scrollTopBtn.classList.add("show");
  }else{
    scrollTopBtn.classList.remove("show");
  }

});

scrollTopBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

});

// Skill Bars
const progressBars = document.querySelectorAll(".progress-bar");

progressBars.forEach(bar => {

  const percent = bar.getAttribute("data-percent");

  bar.style.width = percent + "%";

});

// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Message Sent Successfully!");

  contactForm.reset();

});
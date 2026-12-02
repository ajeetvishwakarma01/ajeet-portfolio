// Current year automatically update
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Scroll reveal animation
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

// Animate cards and headings
document.querySelectorAll(
  "section .card, section .heading, section .subtitle"
).forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});

// Smooth navigation
document.querySelectorAll('nav a').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(
      link.getAttribute("href")
    );

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});
           

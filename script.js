// 1. Mobile Navigation Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});
// 2. Service Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const serviceCards = document.querySelectorAll(".service-card");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Update active button style
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const selectedCategory = button.getAttribute("data-filter");
    // Show or hide cards based on selected category
    serviceCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      if (selectedCategory === "all" || selectedCategory === cardCategory) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});
// 3. Automatic Current Year in Footer
document.getElementById("year").textContent = new Date().getFullYear();
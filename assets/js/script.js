// 'use strict';
// Animation when load page

window.addEventListener("load", () => {
  document.querySelectorAll("section").forEach(sec => {
    sec.classList.add("visible");
  });
});


const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");

// Toggle sidebar
mobileMenuBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // prevent immediate close
  mobileNav.classList.toggle("active");
});

// Close dropdowns on click of links
document.querySelectorAll('.mobile-dropdown .dropdown-toggle').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    btn.parentElement.classList.toggle('open');
  });
});

// Click outside to close sidebar
document.addEventListener("click", (e) => {
  if (!mobileNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
    mobileNav.classList.remove("active");
  }
});

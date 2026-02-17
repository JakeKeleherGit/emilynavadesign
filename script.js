function toggleMenu() {
    const menu = document.getElementById("navMenu");
    menu.classList.toggle("open");
  }

document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const navLinks = navMenu.querySelectorAll("a");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navMenu.classList.toggle("open");
  });

  // Auto-close the menu when clicking a nav link
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navMenu.classList.remove("open");
    });
  });
});

// FIXED: Branding project buttons - removed the problematic single button code
// and kept only the working overlay code

// Branding project buttons overlay functionality
const brandingButtons = document.querySelectorAll('.brandingBtn');
const overlay = document.getElementById('brandingOverlay');
const overlayImage = document.getElementById('overlayImage');
const closeOverlay = document.getElementById('closeOverlay');

brandingButtons.forEach(button => {
  button.addEventListener('click', () => {
    const imgSrc = button.getAttribute('data-image');
    overlayImage.src = imgSrc;
    overlay.classList.remove('hidden');
  });
});

closeOverlay.addEventListener('click', () => {
  overlay.classList.add('hidden');
  overlayImage.src = ''; // clear the image
});

// Close overlay when clicking outside the image
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) {
    overlay.classList.add('hidden');
    overlayImage.src = '';
  }
});
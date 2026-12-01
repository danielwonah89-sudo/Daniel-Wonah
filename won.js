
// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navigationItems = document.querySelectorAll(".nav-links a");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Close the mobile menu after clicking a navigation link
  navigationItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // Close the menu when clicking outside it
  document.addEventListener("click", (event) => {
    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}


// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================

// Select the elements that should animate
const revealElements = document.querySelectorAll(
  ".section-heading, .about-content, .skill-card, .project-card, .experience-card, .technical-skills, .interests-section .container, .contact-section > *"
);

// Add the reveal class to each selected element
revealElements.forEach((element) => {
  element.classList.add("reveal");
});

// Show elements when they enter the screen
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  // Fallback for older browsers
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}


// ===================================
// FOOTER YEAR
// ===================================

const footerText = document.querySelector(".footer-inner p");

if (footerText) {
  footerText.textContent =
    `© ${new Date().getFullYear()} Daniel Wonah. Built with purpose.`;
}



// Mobile Navigation

const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", function() {
    navbar.classList.toggle("active");

    menuIcon.textContent =
        navbar.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a link

document.querySelectorAll("#navbar a").forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");
        menuIcon.textContent = "☰";
    });
});

// Contact Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

    contactForm.reset();
});

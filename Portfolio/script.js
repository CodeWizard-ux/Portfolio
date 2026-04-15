document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Sticky Navbar Effect ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. Scroll Reveal Animation ---
    // Select all elements with the 'hidden' class
    const hiddenElements = document.querySelectorAll('.hidden');

    // Create an observer to watch when elements enter the viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // If the element is visible on the screen
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.1 // Triggers when 10% of the element is visible
    });

    // Tell the observer to watch all hidden elements
    hiddenElements.forEach((el) => observer.observe(el));
});
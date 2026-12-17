
// ======================================
// SAHIL PORTFOLIO - ANIMATIONS
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // 1. Scroll Reveal Animation

    const revealElements = document.querySelectorAll(
        ".section-heading, .cta, .about-content, .project-card"
    );

    // Add reveal class to selected elements
    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    // Check browser support
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");

                    // Stop observing after animation
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }

});
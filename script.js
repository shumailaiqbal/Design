// script.js - Handles dynamic interactions and scroll animations

document.addEventListener("DOMContentLoaded", () => {
    // Setting up the Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once it's visible if you only want it to animate once
                // observer.unobserve(entry.target);
            } else {
                // If you want it to hide again when scrolling up
                entry.target.classList.remove('is-visible');
            }
        });
    }, observerOptions);

    // Observe all sections with the 'fade-in-section' class
    const sections = document.querySelectorAll('.fade-in-section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Optional: Add a slight parallax effect to the glowing background elements on mouse move
    const glows = document.querySelectorAll('.bg-glow');
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        glows.forEach((glow, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (window.innerWidth / 2 - e.pageX) / speed;
            const yOffset = (window.innerHeight / 2 - e.pageY) / speed;
            glow.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });
});

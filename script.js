document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Add animation class to steps
    const steps = document.querySelectorAll('.flex-col.md\\:flex-row');
    steps.forEach((step, index) => {
        step.classList.add('step-item');
    });
});
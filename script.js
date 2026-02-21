document.addEventListener("DOMContentLoaded", function () {

    const reveals = document.querySelectorAll(".reveal");
    const progressBars = document.querySelectorAll(".progress");

    function handleScroll() {
        const windowHeight = window.innerHeight;

        // Reveal Animation
        reveals.forEach((element) => {
            const elementTop = element.getBoundingClientRect().top;
            const revealPoint = 100;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add("active");
            }
        });

        // Skill Progress Animation
        progressBars.forEach((bar) => {
            const barTop = bar.getBoundingClientRect().top;

            if (barTop < windowHeight - 100) {
                bar.style.width = bar.getAttribute("data-progress");
            }
        });
    }

    // Run once on load
    handleScroll();

    // Run on scroll
    window.addEventListener("scroll", handleScroll);

});
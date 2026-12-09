
(() => {
    const sections = document.querySelectorAll(
        ".story-section, " +
        ".timeline-section, " +
        ".skills-section, " +
        ".interests-section"
    );

    if (!("IntersectionObserver" in window)) {
        return;
    }

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(
                        "about-visible"
                    );

                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    sections.forEach(section => {
        section.classList.add("about-animate");
        observer.observe(section);
    });
})();

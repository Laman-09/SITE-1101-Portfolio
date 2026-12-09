
/* =========================
   1. MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close the menu after clicking a link
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

/* =========================
   2. SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
    ".hero-content, .hero-visual, .intro-section, .featured-section"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});

/* =========================
   3. PROJECT CARD EFFECTS
========================= */

const projectCards = document.querySelectorAll(".preview-card");

projectCards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});

/* =========================
   4. CURRENT YEAR
========================= */

const yearElement = document.querySelector(".footer-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// Custom cursor glow
const cursorGlow = document.createElement("div");
cursorGlow.className = "cursor-glow";
document.body.appendChild(cursorGlow);

document.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
});

document.addEventListener("mousedown", () => {
    cursorGlow.classList.add("cursor-click");
});

document.addEventListener("mouseup", () => {
    cursorGlow.classList.remove("cursor-click");
});

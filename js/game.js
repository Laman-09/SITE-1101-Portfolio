
// Interactive resume: chapter discovery game

(() => {
    
const chapters = [
    {
        title: "My Story",
        icon: "✦",
        description:
            "I'm Laman Abdullayeva, a graduate of ADA School. " +
            "My academic performance and GPA earned me admission " +
            "to ADA University in 2026."
    },
    {
        title: "Education",
        icon: "🎓",
        description:
            "I study Computer Engineering at ADA University. " +
            "My academic journey brings together programming, " +
            "digital electronics and engineering concepts."
    },
    {
        title: "My Skills",
        icon: "⌘",
        description:
            "My skills include Python, programming and critical " +
            "thinking. Through practical university projects, " +
            "I am also developing my knowledge of web development, " +
            "digital systems and robotics."
    },
    {
        title: "Beyond Academics",
        icon: "♡",
        description:
            "Outside university, I enjoy sports, fitness, " +
            "photography and cinematography. I have been a Fiesta " +
            "volunteer since January 2025 and volunteered at " +
            "the 2026 Baku Grand Prix."
    },
    {
        title: "Beyond Borders",
        icon: "✳",
        description:
            "Russian is my native language. I have advanced " +
            "English skills, intermediate Azerbaijani and " +
            "beginner-level German."
    },
    {
        title: "Project Journey",
        icon: "⚡",
        description:
            "My SITE 1101 experience includes constructing " +
            "AND, OR and NOT logic gates on a breadboard, " +
            "participating in Hour of Code and working " +
            "with LEGO Mindstorms EV3 robotics."
    }
];

    const grid = document.getElementById("game-grid");

    if (!grid) return;

    const story = document.getElementById("game-story");
    const progress = document.getElementById("game-progress-fill");
    const achievement = document.getElementById("game-achievement");
    const storageKey = "laman-discovery-progress";

    let unlocked = [];

    // Restore previous progress when available.
    try {
        const saved = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
        );

        if (Array.isArray(saved)) {
            unlocked = [...new Set(saved)].filter(
                id => Number.isInteger(id) &&
                      id >= 0 &&
                      id < chapters.length
            );
        }
    } catch {
        unlocked = [];
    }

    function saveProgress() {
        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(unlocked)
            );
        } catch {
            // The game still works if storage is unavailable.
        }
    }

    function createCards() {
        chapters.forEach((chapter, index) => {
            const card = document.createElement("button");

            card.type = "button";
            card.className = "game-card";
            card.dataset.chapter = index;

            card.innerHTML = `
                <div class="game-card-top">
                    <span class="game-card-icon">
                        ${chapter.icon}
                    </span>
                    <span class="game-card-status"></span>
                </div>
                <h3>${chapter.title}</h3>
                <p class="game-card-caption"></p>
            `;

            card.addEventListener("click", () => {
                unlockChapter(index);
            });

            grid.appendChild(card);
        });
    }

    function unlockChapter(index) {
        const wasComplete =
            unlocked.length === chapters.length;

        if (!unlocked.includes(index)) {
            unlocked.push(index);
            saveProgress();
        }

        const chapter = chapters[index];

        document.getElementById(
            "chapter-number"
        ).textContent = `CHAPTER 0${index + 1}`;

        document.getElementById(
            "chapter-title"
        ).textContent = chapter.title;

        document.getElementById(
            "chapter-description"
        ).textContent = chapter.description;

        story.hidden = false;

        updateGame();

        if (!wasComplete &&
            unlocked.length === chapters.length) {
            celebrate();
        }
    }

    function updateGame() {
        const count = unlocked.length;

        const percentage = Math.round(
            count / chapters.length * 100
        );

        document.getElementById(
            "game-percent"
        ).textContent = `${percentage}%`;

        document.getElementById(
            "game-xp"
        ).textContent = `${count * 100} XP`;

        document.getElementById(
            "game-count"
        ).textContent = `${count} / ${chapters.length}`;

        progress.style.width = `${percentage}%`;

        progress.parentElement.setAttribute(
            "aria-valuenow", percentage
        );

        grid.querySelectorAll(".game-card").forEach(card => {
            const index = Number(card.dataset.chapter);
            const isUnlocked = unlocked.includes(index);

            card.classList.toggle("unlocked", isUnlocked);

            card.querySelector(
                ".game-card-status"
            ).textContent = isUnlocked ? "✓ UNLOCKED" : "LOCKED";

            card.querySelector(
                ".game-card-caption"
            ).textContent = isUnlocked
                ? "Read chapter again"
                : "Click to discover · +100 XP";

            card.setAttribute("aria-label",
                `${chapters[index].title}, ` +
                `${isUnlocked ? "unlocked" : "locked"}`
            );
        });

        const complete = count === chapters.length;

        achievement.classList.toggle("completed", complete);

        document.getElementById(
            "achievement-message"
        ).textContent = complete
            ? "Achievement unlocked! You discovered all six chapters."
            : "Unlock all six chapters to earn this achievement.";
    }

    function celebrate() {
        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) return;

        const container =
            document.getElementById("game-confetti");

        const game = document.getElementById("discovery-game");

        const colors = [
            "#F7F0E6",
            "#D9B9B8",
            "#B77D8D",
            "#D4AF37",
            "#70283D"
        ];

        for (let i = 0; i < 65; i++) {
            const piece = document.createElement("span");

            piece.className = "game-confetti-piece";

            piece.style.left = Math.random() * 100 + "%";

            piece.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.animationDelay =
                Math.random() * 0.8 + "s";

            piece.style.setProperty(
                "--fall-distance",
                game.offsetHeight + 40 + "px"
            );

            container.appendChild(piece);

            setTimeout(() => piece.remove(), 4000);
        }
    }

    document.getElementById("game-reset")
        .addEventListener("click", () => {
            unlocked = [];
            story.hidden = true;
            saveProgress();
            updateGame();
        });

    createCards();
    updateGame();
})();

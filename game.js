document.addEventListener("DOMContentLoaded", () => {

    // Game elements
    const screens = document.querySelectorAll(".screen");
    const startButton = document.getElementById("start-button");
    const starField = document.getElementById("star-field");
    const starCount = document.getElementById("star-count");
    const progressFill = document.getElementById("progress-fill");
    const blowButton = document.getElementById("blow-button");
    const wishMessage = document.getElementById("wish-message");
    const letterButton = document.getElementById("letter-button");
    const finalButton = document.getElementById("final-button");
    const replayButton = document.getElementById("replay-button");
    const confettiContainer = document.getElementById("confetti-container");

    // Game configuration
    const TOTAL_STARS = 18;

    let collectedStars = 0;
    let candlesBlown = false;

    // Background stars
    function createBackgroundStars() {
        const background = document.getElementById("stars-background");
        background.innerHTML = "";

        for (let i = 0; i < 90; i++) {
            const star = document.createElement("span");

            star.className = "background-star";
            star.textContent = Math.random() > 0.5 ? "✦" : "·";

            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            star.style.fontSize = (Math.random() * 12 + 5) + "px";
            star.style.animationDelay = Math.random() * 4 + "s";
            star.style.animationDuration = (Math.random() * 3 + 2) + "s";

            background.appendChild(star);
        }
    }

    // Change active screen
    function showScreen(screenId) {
        screens.forEach(screen => {
            screen.classList.remove("active");
        });

        const target = document.getElementById(screenId);

        if (target) {
            target.classList.add("active");
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }
    }

    // Start the adventure
    startButton.addEventListener("click", () => {
        resetGame();
        showScreen("game-screen");
        createGameStars();
    });

    // Create 18 collectible stars
    function createGameStars() {
        starField.innerHTML = "";

        for (let i = 0; i < TOTAL_STARS; i++) {
            const star = document.createElement("button");

            star.className = "collect-star";
            star.textContent = "✦";
            star.type = "button";
            star.setAttribute("aria-label", `Collect star ${i + 1}`);

            star.addEventListener("click", () => {
                collectStar(star);
            });

            starField.appendChild(star);
        }
    }

    // Collect an individual star
    function collectStar(star) {
        if (star.classList.contains("collected")) {
            return;
        }

        star.classList.add("collected");
        star.textContent = "★";
        star.setAttribute("aria-label", "Star collected");

        collectedStars++;

        starCount.textContent = `${collectedStars} / ${TOTAL_STARS}`;

        const percentage = (collectedStars / TOTAL_STARS) * 100;

        progressFill.style.width = percentage + "%";

        if (collectedStars === TOTAL_STARS) {
            setTimeout(() => {
                launchCelebration();
            }, 800);
        }
    }

    // Unlock the birthday celebration
    function launchCelebration() {
        showScreen("celebration-screen");
        createConfetti(100);
    }

    // Blow out birthday candles
    blowButton.addEventListener("click", () => {
        if (candlesBlown) {
            return;
        }

        candlesBlown = true;

        document.querySelectorAll(".flame").forEach(flame => {
            flame.classList.add("off");
        });

        blowButton.classList.add("hidden");
        wishMessage.classList.remove("hidden");

        createConfetti(160);
    });

    // Open the birthday letter
    letterButton.addEventListener("click", () => {
        showScreen("letter-screen");
    });

    // Reveal the final surprise
    finalButton.addEventListener("click", () => {
        showScreen("final-screen");
        createConfetti(200);
    });

    // Create animated confetti
    function createConfetti(amount) {
        const colors = [
            "#ffb6d9",
            "#d6aaff",
            "#fff0fa",
            "#ffd47e",
            "#bba2ff",
            "#ffffff"
        ];

        for (let i = 0; i < amount; i++) {
            const piece = document.createElement("div");

            piece.className = "confetti";

            piece.style.left = Math.random() * 100 + "%";
            piece.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.animationDuration =
                (Math.random() * 3 + 2) + "s";

            piece.style.animationDelay =
                Math.random() * 2 + "s";

            piece.style.borderRadius =
                Math.random() > 0.5 ? "50%" : "2px";

            confettiContainer.appendChild(piece);

            piece.addEventListener("animationend", () => {
                piece.remove();
            }, { once: true });
        }
    }

    // Replay the entire birthday adventure
    function resetGame() {
        collectedStars = 0;
        candlesBlown = false;

        starCount.textContent = `0 / ${TOTAL_STARS}`;
        progressFill.style.width = "0%";

        wishMessage.classList.add("hidden");
        blowButton.classList.remove("hidden");

        document.querySelectorAll(".flame").forEach(flame => {
            flame.classList.remove("off");
        });

        confettiContainer.innerHTML = "";
        starField.innerHTML = "";
    }

    // Replay button
    replayButton.addEventListener("click", () => {
        resetGame();
        showScreen("intro-screen");
    });

    // Initialize the experience
    createBackgroundStars();

});
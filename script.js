// =========================
// LOADER
// =========================

window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.opacity = "0";
        document.getElementById("loader").style.visibility = "hidden";
    }, 2500);
});

// =========================
// OPEN STORY
// =========================

function startStory() {
    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });
}

// =========================
// FLOATING HEARTS
// =========================

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (18 + Math.random() * 25) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 350);

// =========================
// SCROLL FADE ANIMATION
// =========================

const sections = document.querySelectorAll(".chapter,.letter");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0px)";
            entry.target.style.transition = "1s";

        }

    });

}, {
    threshold: 0.2
});

sections.forEach(section => {

    section.style.opacity = 0;
    section.style.transform = "translateY(80px)";

    observer.observe(section);

});

// =========================
// SURPRISE BUTTON
// =========================

const btn = document.getElementById("surprise");

btn.addEventListener("click", () => {

    launchConfetti();

    setTimeout(() => {

        document.getElementById("ending").style.display = "flex";

        document.getElementById("ending").scrollIntoView({
            behavior: "smooth"
        });

    }, 1200);

});

// =========================
// SIMPLE CONFETTI
// =========================

function launchConfetti() {

    for (let i = 0; i < 180; i++) {

        let confetti = document.createElement("div");

        confetti.style.position = "fixed";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.width = "10px";
        confetti.style.height = "10px";

        const colors = [
            "#ff4d88",
            "#ffd54f",
            "#ff80ab",
            "#ffffff",
            "#ff1744",
            "#ff6ec7"
        ];

        confetti.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.borderRadius = "50%";

        confetti.style.zIndex = "99999";

        confetti.style.transition =
            "transform 4s linear, top 4s linear, opacity 4s";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.style.transform =
                `translateY(${window.innerHeight + 200}px) rotate(${Math.random() * 720}deg)`;

            confetti.style.opacity = 0;

        }, 30);

        setTimeout(() => {

            confetti.remove();

        }, 4500);

    }

}

// =========================
// TYPING EFFECT
// =========================

const letter = document.querySelector(".letter p");

const originalText = letter.innerHTML;

letter.innerHTML = "";

let index = 0;

function typeLetter() {

    if (index < originalText.length) {

        letter.innerHTML += originalText.charAt(index);

        index++;

        setTimeout(typeLetter, 18);

    }

}

const letterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            typeLetter();

            letterObserver.disconnect();

        }

    });

});

letterObserver.observe(document.querySelector(".letter"));

// =========================
// ENDING HEART BURST
// =========================

function heartExplosion() {

    for (let i = 0; i < 35; i++) {

        const h = document.createElement("div");

        h.innerHTML = "💖";

        h.style.position = "fixed";

        h.style.left = "50%";
        h.style.top = "50%";

        h.style.fontSize = (18 + Math.random() * 30) + "px";

        h.style.pointerEvents = "none";

        h.style.zIndex = "999999";

        document.body.appendChild(h);

        let x = (Math.random() - 0.5) * 900;
        let y = (Math.random() - 0.5) * 900;

        h.animate([
            {
                transform: "translate(0,0)",
                opacity: 1
            },
            {
                transform: `translate(${x}px,${y}px)`,
                opacity: 0
            }
        ], {
            duration: 2200
        });

        setTimeout(() => h.remove(), 2200);

    }

}

btn.addEventListener("click", () => {

    setTimeout(() => {

        heartExplosion();

    }, 1500);

});
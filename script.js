const music = document.getElementById("bgMusic");

/* Open Envelope */
function openEnvelope() {
    document.querySelector(".envelope").classList.toggle("open");
    music.play();
}

/* YES BUTTON */
function sayYes(event) {
    event.stopPropagation();

    // Show popup
    document.getElementById("lovePopup").classList.add("show");

    // Animate photos
    document.querySelectorAll(".photo").forEach(photo => {
        photo.classList.add("love");
    });

    // Heart explosion
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("div");
        heart.className = "explode";
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 1000);
    }
}

/* Close Popup */
function closePopup() {
    document.getElementById("lovePopup").classList.remove("show");
}

/* NO BUTTON RUNS AWAY */
function moveNo(event) {
    event.stopPropagation();
    const noBtn = document.getElementById("noBtn");

    const x = Math.random() * 300 - 150;
    const y = Math.random() * 200 - 100;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

/* Falling Hearts */
function createHeart() {
    const heart = document.createElement("span");
    heart.innerHTML = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.querySelector(".hearts").appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 300);
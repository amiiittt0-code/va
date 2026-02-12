/* 💖 CORE CONFIGURATION */
// 🎵 REPLACE THIS URL WITH YOUR OWN MUSIC FILE (e.g., "music.mp3")
const bgMusicURL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

/* 💖 COMMON FUNCTIONS (Hearts, Music) */

// Background Hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("bg-heart");
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 2 + 3 + "s";

    // Random size
    const size = Math.random() * 20 + 10 + "px";
    heart.style.width = size;
    heart.style.height = size;

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}
// Start hearts immediately
setInterval(createHeart, 300);

// Music Logic
const audio = document.getElementById("bg-music");

// Initialize Music Source
if (audio) {
    // If the source is different or not set, update it
    const source = audio.querySelector("source");
    if (source && source.src !== bgMusicURL) {
        source.src = bgMusicURL;
        audio.load();
    }
}

function toggleMusic() {
    if (audio.paused) {
        audio.play().then(() => {
            document.querySelector('.music-control').innerHTML = "🎵 Pause Music";
        }).catch(e => console.log("User interaction needed"));
    } else {
        audio.pause();
        document.querySelector('.music-control').innerHTML = "🎵 Play Music";
    }
}
// Try auto-play (often blocked, but worth a try)
window.addEventListener('load', () => {
    if (audio) {
        audio.volume = 0.5;
        // Attempt play
        audio.play().catch(() => {
            // If blocked, UI shows 'Play Music'
            document.querySelector('.music-control').innerHTML = "🎵 Play Music";
        });
    }
});


/* 🎞️ SLIDESHOW LOGIC (For Memories Page) */
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return; // Exit if not on memories page

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 2000); // Change image every 2 seconds
}
// Initialize if slides exist
if (document.getElementsByClassName("slide").length > 0) {
    showSlides();
}


/* ⏳ TIMER LOGIC (For Proposal Page) */
function startTimer() {
    const timerEl = document.getElementById("timer");
    if (!timerEl) return;

    // Set start date: 1 year ago from today for demo
    const startDate = new Date();
    startDate.setFullYear(startDate.getFullYear() - 1);

    function updateTimer() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        timerEl.innerHTML =
            `We have been together for<br>${days} days ${hours} hours ${minutes} minutes ${seconds} seconds ❤️`;
    }
    setInterval(updateTimer, 1000);
}
startTimer();


/* 💌 ENVELOPE LOGIC (For Letter Page) */
function openLetter() {
    const content = document.getElementById("letter-content");
    const btn = document.querySelector(".btn-love");

    // Animate opening
    content.style.display = "block";
    btn.style.display = "none"; // Hide button after opening

    // Scroll to letter
    content.scrollIntoView({ behavior: 'smooth' });
}


/* 🎮 PROPOSAL LOGIC */
function moveButton() {
    const btn = document.getElementById("btn-no");
    if (!btn) return;

    const x = Math.random() * (window.innerWidth - 200);
    const y = Math.random() * (window.innerHeight - 100);
    btn.style.position = "fixed";
    btn.style.left = x + "px";
    btn.style.top = y + "px";
}

function acceptProposal() {
    window.location.href = "surprise.html";
}


/* 🎉 SURPRISE PAGE CONFETTI */
function fireConfetti() {
    if (!document.getElementById("final-message")) return;

    const colors = ['#ff4d6d', '#ff8fa3', '#fff0f3', '#ffd700', '#ff0000'];
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 5 + 5 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.zIndex = '1000';
        confetti.style.borderRadius = '50%';
        confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
        document.body.appendChild(confetti);

        const animationDuration = Math.random() * 3 + 2 + 's';
        confetti.style.transition = `top ${animationDuration} ease-out, transform ${animationDuration} linear`;

        setTimeout(() => {
            confetti.style.top = '110vh';
            confetti.style.transform = `rotate(${Math.random() * 720}deg)`;
        }, 100);

        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
}
// Fire confetti on load if on surprise page
if (document.getElementById("final-message")) {
    fireConfetti();
    setInterval(fireConfetti, 4000); // Continuous celebration
}


/* ⌨️ TYPEWRITER (Index Page) */
function typeWriter() {
    const typeWriterElement = document.getElementById("typewriter-text");
    if (!typeWriterElement) return;

    const text = typeWriterElement.getAttribute("data-text");
    let i = 0;

    typeWriterElement.innerHTML = ""; // Clear initial
    function type() {
        if (i < text.length) {
            typeWriterElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 100);
        } else {
            // Show enter button after typing
            const btn = document.getElementById("enter-btn");
            if (btn) btn.classList.remove("hidden");
        }
    }
    type();
}
window.onload = typeWriter;

/* 📸 PHOTO COLLAGE LOGIC */
function handleImageUpload(event) {
    const files = event.target.files;
    const collageContainer = document.getElementById("photo-collage");
    const placeholder = document.querySelector(".collage-placeholder");
    const template = document.getElementById("collage-item-template");

    // Load existing from localStorage or start new
    let savedPhotos = JSON.parse(localStorage.getItem("collagePhotos") || "[]");

    if (files.length > 0 && placeholder) {
        placeholder.style.display = "none";
    }

    Array.from(files).forEach(file => {
        if (!file.type.startsWith("image/")) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            // Save to localStorage
            savedPhotos.push(e.target.result);
            localStorage.setItem("collagePhotos", JSON.stringify(savedPhotos));

            // Clone template
            const clone = template.content.cloneNode(true);
            const img = clone.querySelector("img");
            img.src = e.target.result;

            // Random rotation for scrapbook feel
            const randomRotate = Math.random() * 6 - 3; // -3 to +3 degrees
            const item = clone.querySelector(".collage-item");
            item.style.transform = `rotate(${randomRotate}deg)`;

            collageContainer.appendChild(clone);
        };
        reader.readAsDataURL(file);
    });
}

// Load collage from localStorage on page load
window.addEventListener("DOMContentLoaded", function () {
    const collageContainer = document.getElementById("photo-collage");
    const placeholder = document.querySelector(".collage-placeholder");
    const template = document.getElementById("collage-item-template");
    let savedPhotos = JSON.parse(localStorage.getItem("collagePhotos") || "[]");
    if (savedPhotos.length > 0 && placeholder) {
        placeholder.style.display = "none";
    }
    savedPhotos.forEach(src => {
        const clone = template.content.cloneNode(true);
        const img = clone.querySelector("img");
        img.src = src;
        const randomRotate = Math.random() * 6 - 3;
        const item = clone.querySelector(".collage-item");
        item.style.transform = `rotate(${randomRotate}deg)`;
        collageContainer.appendChild(clone);
    });
});

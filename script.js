/*
====================================
EDIT BAGIAN INI
====================================
*/

const birthdayDate = "2027-04-28T00:00:00";

/*
====================================
ELEMENT
====================================
*/

const countdownPage = document.getElementById("countdownPage");
const birthdayPage = document.getElementById("birthdayPage");
const galleryPage = document.getElementById("galleryPage");
const videoPage = document.getElementById("videoPage");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const openBtn = document.getElementById("openBtn");
const galleryBtn = document.getElementById("galleryBtn");
const videoBtn = document.getElementById("videoBtn");
const restartBtn = document.getElementById("restartBtn");

const music = document.getElementById("bgMusic");

/*
====================================
COUNTDOWN
====================================
*/

function updateCountdown() {

    const now = new Date().getTime();
    const target = new Date(birthdayDate).getTime();

    const distance = target - now;

    if (distance < 0) {
        clearInterval(timer);

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

const timer = setInterval(updateCountdown, 1000);

updateCountdown();

/*
====================================
NAVIGATION
====================================
*/

function showPage(page) {

    document
        .querySelectorAll(".page")
        .forEach(section => {

            section.classList.remove("active");

        });

    page.classList.add("active");
}

/*
====================================
BUTTON EVENT
====================================
*/

document
    .getElementById("openBtn")
    .addEventListener("click", function () {

        document
            .getElementById("countdownPage")
            .classList.remove("active");

        document
            .getElementById("birthdayPage")
            .classList.add("active");

        console.log("Tombol bekerja!");

    });

galleryBtn.addEventListener("click", () => {

    showPage(galleryPage);

});

videoBtn.addEventListener("click", () => {

    showPage(videoPage);

});

restartBtn.addEventListener("click", () => {

    showPage(countdownPage);

});

/*
====================================
PARTICLE EFFECT
====================================
*/

function createParticle() {

    const particle =
        document.createElement("div");

    particle.className = "floating-particle";

    particle.style.left =
        Math.random() * 100 + "vw";

    particle.style.animationDuration =
        5 + Math.random() * 10 + "s";

    particle.style.opacity =
        Math.random();

    particle.style.transform =
        `scale(${Math.random() + 0.5})`;

    document.body.appendChild(particle);

    setTimeout(() => {

        particle.remove();

    }, 15000);
}

setInterval(createParticle, 500);

/*
====================================
TAMBAHKAN STYLE PARTICLE
====================================
*/

const style =
document.createElement("style");

style.innerHTML = `
.floating-particle{

    position:fixed;

    bottom:-20px;

    width:12px;
    height:12px;

    background:
    radial-gradient(
        circle,
        rgba(255,255,255,.9),
        rgba(255,255,255,0)
    );

    border-radius:50%;

    pointer-events:none;

    animation:
    floatUp linear forwards;

    z-index:-1;
}

@keyframes floatUp{

    from{

        transform:
        translateY(0);

        opacity:0;
    }

    20%{

        opacity:1;
    }

    to{

        transform:
        translateY(-110vh);

        opacity:0;
    }
}
`;

document.head.appendChild(style);

/*
====================================
TYPEWRITER EFFECT
====================================
*/

const message =
document.getElementById(
    "birthdayMessage"
);

const originalText =
message.innerHTML.trim();

message.innerHTML = "";

function typeEffect() {

    let index = 0;

    message.innerHTML = "";

    function type() {

        if (index < originalText.length) {

            message.innerHTML += originalText.charAt(index);

            index++;

            const speed =
                originalText.charAt(index - 1) === "."
                    ? 300
                    : 25;

            setTimeout(type, speed);
        }
    }

    type();
}

/*
====================================
START TYPEWRITER
====================================
*/

openBtn.addEventListener(
    "click",
    () => {

        setTimeout(
            typeEffect,
            600
        );

    },
    { once: true }
);

/*
====================================
AUTO ENABLE BUTTON
====================================
*/

openBtn.disabled = false;

/*
Kalau ingin hanya bisa dibuka
setelah countdown selesai:

Ganti:

openBtn.disabled = false;

Menjadi:

openBtn.disabled = true;

Lalu hapus komentar ini:

if(distance <= 0){
    openBtn.disabled = false;
}
*/

/* ======================================
   PREMIUM FEATURES
====================================== */

/* ========= Loader ========= */

window.addEventListener("load", () => {

    const loader = document.createElement("div");

    loader.className = "loader";

    loader.innerHTML = `
        <div class="loader-heart">❤️</div>
        <div class="loader-text">
            Preparing Your Surprise...
        </div>
    `;

    document.body.appendChild(loader);

    setTimeout(() => {

        loader.classList.add("hidden");

        setTimeout(() => {

            loader.remove();

        }, 1000);

    }, 2500);

});


/* ========= Floating Hearts ========= */

function createHeart() {

    const heart =
        document.createElement("div");

    heart.className =
        "floating-heart";

    heart.innerHTML = [
        "❤️",
        "💕",
        "💖",
        "✨"
    ][Math.floor(
        Math.random() * 4
    )];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        15 + Math.random() * 20 + "px";

    heart.style.animationDuration =
        6 + Math.random() * 6 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 12000);

}

setInterval(createHeart, 800);


/* ========= Music Button ========= */

const musicBtn =
document.createElement("button");

musicBtn.className =
"music-btn";

musicBtn.innerHTML = "🔊";

document.body.appendChild(
    musicBtn
);

let isMuted = false;

musicBtn.addEventListener(
    "click",
    () => {

        if (isMuted) {

            music.muted = false;

            musicBtn.innerHTML =
            "🔊";

        } else {

            music.muted = true;

            musicBtn.innerHTML =
            "🔇";

        }

        isMuted = !isMuted;

    }
);


/* ========= Confetti ========= */

function launchConfetti() {

    const colors = [

        "#ff4d6d",
        "#ff85a1",
        "#ffd166",
        "#c77dff",
        "#7b2cbf",
        "#ffffff"

    ];

    for (
        let i = 0;
        i < 120;
        i++
    ) {

        const confetti =
            document.createElement(
                "div"
            );

        confetti.className =
            "confetti";

        confetti.style.left =
            Math.random() * 100 +
            "vw";

        confetti.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];

        confetti.style.animationDuration =
            3 +
            Math.random() * 3 +
            "s";

        confetti.style.opacity =
            Math.random();

        document.body.appendChild(
            confetti
        );

        setTimeout(() => {

            confetti.remove();

        }, 6000);

    }

}


/* ========= Birthday Effects ========= */

openBtn.addEventListener(
    "click",
    () => {

        launchConfetti();

        music.play().catch(
            () => {}
        );

    }
);


/* ========= Auto Open ========= */

function autoOpenBirthday() {

    const target =
        new Date(
            birthdayDate
        ).getTime();

    const now =
        new Date().getTime();

    if (now >= target) {

        openBtn.disabled =
        false;

        openBtn.innerHTML =
        "Buka Surprise ❤️";

    }

}

setInterval(
    autoOpenBirthday,
    1000
);


/* ========= Mouse Glow ========= */

const glow =
document.createElement("div");

glow.style.cssText = `

position:fixed;
width:250px;
height:250px;
border-radius:50%;
pointer-events:none;

background:
radial-gradient(
circle,
rgba(255,120,200,.12),
transparent 70%
);

transform:
translate(-50%,-50%);

z-index:-1;

`;

document.body.appendChild(
    glow
);

document.addEventListener(
    "mousemove",
    e => {

        glow.style.left =
        e.clientX + "px";

        glow.style.top =
        e.clientY + "px";

    }
);


/* ========= Gallery Animation ========= */

const photos =
document.querySelectorAll(
    ".polaroid"
);

photos.forEach(
    (
        photo,
        index
    ) => {

        photo.style.opacity = 0;

        photo.style.transform +=
        `
        translateY(50px)
        `;

        setTimeout(() => {

            photo.style.transition =
            ".8s ease";

            photo.style.opacity = 1;

        }, index * 250);

    }
);


/* ========= Video Autoplay ========= */

const video =
document.querySelector(
    "video"
);

if (video) {

    video.addEventListener(
        "play",
        () => {

            music.pause();

        }
    );

    video.addEventListener(
        "ended",
        () => {

            music.play();

        }
    );

}


/* ========= Smooth Scroll ========= */

document.documentElement
.style.scrollBehavior =
"smooth";


/* ========= Console Message ========= */

console.log(`

❤️ Happy Birthday Website ❤️

Made with love.

`);

function createPetal() {
    const petal = document.createElement("div");

    petal.className = "petal";
    petal.innerHTML = "🌸";

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = 15 + Math.random() * 15 + "px";
    petal.style.animationDuration = 8 + Math.random() * 5 + "s";

    document.body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 15000);
}

setInterval(createPetal, 1200);

openBtn.addEventListener("click", () => {

    showPage(birthdayPage);

    music.play()
        .catch(err => {
            console.log("Autoplay diblokir:", err);
        });

});
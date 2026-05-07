const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const reactionText = document.getElementById("reactionText");
const panda = document.querySelector(".panda");

let noAttempts = 0;

/* Reactions */

const reactions = [
    "Nice try 👀",
    "Panda disagrees 🐼",
    "That option seems unavailable 😭",
    "Are you sureeee? 💖",
    "Illegal choice detected 🚨",
    "The panda is judging you 😐"
];
const introMusic =
    document.getElementById("introMusic");

const revealMusic =
    document.getElementById("revealMusic");
    const boingSound =
    document.getElementById("boingSound");

const magicSound =
    document.getElementById("magicSound");
/* NO Button Escape */

noBtn.addEventListener("mouseover", () => {
/* Boing Sound */

boingSound.currentTime = 0;

boingSound.volume = 0.45;

boingSound.pause();

boingSound.currentTime = 0;

boingSound.play();
    noAttempts++;
/* Remove NO button after many attempts */

if(noAttempts >= 15){

    noBtn.style.opacity = "0";

    noBtn.style.pointerEvents = "none";

    noBtn.style.transform = "scale(0)";

    reactionText.innerText =
        "Panda has accepted your fate 💖";
}
    /* Random movement */

    const x =
        Math.random() * 500 - 250;

    const y =
        Math.random() * 300 - 150;

    noBtn.style.transform =
        `translate(${x}px, ${y}px)`;

    /* Bubble movement */

    const maxWidth =
    window.innerWidth - 300;

const maxHeight =
    window.innerHeight - 150;

const randomX =
    Math.random() * maxWidth;

const randomY =
    Math.random() * maxHeight;

reactionText.style.left =
    `${randomX}px`;

reactionText.style.top =
    `${randomY}px`;

    /* Reaction text */

    reactionText.innerText =
        reactions[
            noAttempts % reactions.length
        ];

    /* YES growth */

    const scale =
        1 + (noAttempts * 0.12);

    yesBtn.style.scale = scale;

    /* Panda reaction */

    /* Panda Bounce Effect */

panda.classList.add("panda-react");

setTimeout(() => {
    panda.classList.remove("panda-react");
}, 300);

});
/* Panda Heart Kiss */

panda.addEventListener("click", (e) => {

    const heart =
        document.createElement("div");

    heart.classList.add("kiss-heart");

    heart.innerHTML = "💖";

    heart.style.left =
        `${e.clientX}px`;

    heart.style.top =
        `${e.clientY}px`;

    document.body.appendChild(heart);

    /* Remove after animation */

    setTimeout(() => {
        heart.remove();
    }, 2000);

});
/* Falling Bamboo */

const bambooContainer =
    document.querySelector(".bamboo-container");

function createBamboo(){

    const bamboo =
        document.createElement("div");

    bamboo.classList.add("bamboo");

    bamboo.innerHTML = "🎋";

    bamboo.style.left =
        Math.random() * window.innerWidth + "px";

    bamboo.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    bamboo.style.fontSize =
        (18 + Math.random() * 18) + "px";

    bambooContainer.appendChild(bamboo);

    setTimeout(() => {
        bamboo.remove();
    }, 11000);

}

/* Spawn Bamboo */

setInterval(createBamboo, 700);
/* YES Button Transition */

/* Reveal Transition */

const revealSection =
    document.getElementById("revealSection");

yesBtn.addEventListener("click", () => {
    /* Magic Chime */

magicSound.volume = 0.6;

magicSound.play();
/* Switch Music */

introMusic.pause();
introMusic.currentTime = 0;
revealMusic.volume = 0.55;

revealMusic.play();
    /* Fade Panda World */

    document.querySelector(".container")
        .style.opacity = "0";

    reactionText.style.opacity = "0";

    /* Activate Reveal */

    setTimeout(() => {

        revealSection.classList.add("active");

    }, 1200);

});
/* Cosmic Cursor Sparkles */

document.addEventListener("mousemove", (e) => {

    if(!revealSection.classList.contains("active"))
        return;

    const sparkle =
        document.createElement("div");

    sparkle.classList.add("cosmic-sparkle");

    sparkle.style.left =
        e.clientX + "px";

    sparkle.style.top =
        e.clientY + "px";

    /* Random drift */

    sparkle.style.setProperty(
        "--driftX",
        `${Math.random()*100-50}px`
    );

    document.body.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1600);

});
/* Start Intro Music */

document.addEventListener("mousemove", startIntroMusic, { once: true });

document.addEventListener("click", startIntroMusic, { once: true });

function startIntroMusic(){

    if(revealSection.classList.contains("active"))
        return;

    introMusic.volume = 0.35;

    introMusic.play();
}
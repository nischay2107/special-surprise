/* =========================
   PAGE 3 - BIRTHDAY REVEAL
========================= */


/* -------------------------
   TYPEWRITER
------------------------- */

const text = `Today is a little reminder of how special you are.

May your day be filled with happiness,
beautiful moments and lots of reasons to smile. 🌸

Happy Birthday once again! 🎂❤️`;

let i = 0;

const typing = document.getElementById("typing");
const nextBtn = document.getElementById("nextBtn");


function typeWriter() {

    if (i < text.length) {

        if (text.charAt(i) === "\n") {
            typing.innerHTML += "<br>";
        } else {
            typing.innerHTML += text.charAt(i);
        }

        i++;

        setTimeout(typeWriter, 45);

    } else {

        nextBtn.style.display = "inline-block";

    }
}


/* -------------------------
   NEXT PAGE
------------------------- */

function goNext() {

    window.location.href = "gift.html";

}


/* -------------------------
   BALLOONS & SPARKLES
------------------------- */

function createEffect() {

    const effect = document.createElement("div");

    effect.className = "effect";

    const symbols = [
        "🎈",
        "🎈",
        "✨",
        "🎈",
        "⭐"
    ];

    effect.innerHTML =
        symbols[Math.floor(Math.random() * symbols.length)];

    effect.style.left =
        Math.random() * 100 + "vw";

    effect.style.fontSize =
        (18 + Math.random() * 18) + "px";

    effect.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    document
        .querySelector(".effects")
        .appendChild(effect);

    setTimeout(() => {

        effect.remove();

    }, 11000);
}


/* Create effects continuously */

setInterval(createEffect, 450);


/* Start typewriter */

typeWriter();

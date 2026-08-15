/* =========================
   PAGE 6 - FUNNY ENDING
========================= */


/* -------------------------
   START AGAIN
------------------------- */

function restart() {

    window.location.href = "index.html";

}


/* -------------------------
   STARS & CONFETTI
------------------------- */

function createEffect() {

    const effect = document.createElement("div");

    effect.className = "effect";

    const symbols = [
        "✨",
        "⭐",
        "🎉",
        "💫",
        "✦",
        "🎊"
    ];

    effect.innerHTML =
        symbols[
            Math.floor(
                Math.random() * symbols.length
            )
        ];


    effect.style.left =
        Math.random() * 100 + "vw";


    effect.style.fontSize =
        (14 + Math.random() * 16) + "px";


    effect.style.animationDuration =
        (4 + Math.random() * 5) + "s";


    document
        .querySelector(".effects")
        .appendChild(effect);


    setTimeout(() => {

        effect.remove();

    }, 10000);

}


/* Create effects continuously */

setInterval(createEffect, 350);
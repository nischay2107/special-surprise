/* =========================
   PAGE 4 - OUR STORY
========================= */


/* -------------------------
   NEXT PAGE
------------------------- */

function goNext() {

    window.location.href = "letter.html";

}


/* -------------------------
   STARS & PARTICLES
------------------------- */

function createEffect() {

    const effect = document.createElement("div");

    effect.className = "effect";

    const symbols = [
        "✨",
        "⭐",
        "✦",
        "·",
        "✧"
    ];

    effect.innerHTML =
        symbols[
            Math.floor(
                Math.random() * symbols.length
            )
        ];


    effect.style.left =
        Math.random() * 100 + "vw";

    effect.style.top =
        Math.random() * 100 + "vh";


    effect.style.fontSize =
        (10 + Math.random() * 15) + "px";


    effect.style.animationDuration =
        (2 + Math.random() * 3) + "s";


    document
        .querySelector(".effects")
        .appendChild(effect);


    setTimeout(() => {

        effect.remove();

    }, 5000);

}


/* Create stars continuously */

setInterval(createEffect, 350);
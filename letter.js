/* =========================
   PAGE 5 - LETTER
========================= */


/* -------------------------
   NEXT PAGE
------------------------- */

function goNext() {

    window.location.href = "efforts.html";

}


/* -------------------------
   FLOATING HEARTS
------------------------- */

function createEffect() {

    const effect = document.createElement("div");

    effect.className = "effect";

    const symbols = [
        "💗",
        "💕",
        "💖",
        "✨"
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
        (12 + Math.random() * 14) + "px";


    effect.style.animationDuration =
        (6 + Math.random() * 4) + "s";


    document
        .querySelector(".effects")
        .appendChild(effect);


    setTimeout(() => {

        effect.remove();

    }, 11000);

}


/* Create hearts continuously */

setInterval(createEffect, 700);
/* =========================
   PAGE 0 - INTRO
========================= */


/* -------------------------
   START WEBSITE
------------------------- */

function startWebsite() {

    sessionStorage.setItem("startMusic", "true");

    window.location.href = "main.html";
}


/* -------------------------
   CREATE STARS
------------------------- */

function createStar() {

    const star = document.createElement("div");

    star.className = "star";

    const symbols = [
        "✦",
        "✧",
        "·",
        "⋆",
        "✨"
    ];

    star.innerHTML =
        symbols[
            Math.floor(
                Math.random() * symbols.length
            )
        ];

    star.style.left =
        Math.random() * 100 + "vw";

    star.style.top =
        Math.random() * 100 + "vh";

    star.style.fontSize =
        (8 + Math.random() * 12) + "px";

    star.style.animationDelay =
        Math.random() * 3 + "s";

    document
        .querySelector(".stars")
        .appendChild(star);
}


/* -------------------------
   CREATE BACKGROUND STARS
------------------------- */

for (let i = 0; i < 45; i++) {

    createStar();

}

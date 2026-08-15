/* =========================
   CONTINUOUS WEBSITE MUSIC
========================= */

const music = new Audio("khudayakhair.mp3");

music.loop = true;
music.volume = 0.6;


/* -------------------------
   RESTORE PREVIOUS POSITION
------------------------- */

const savedTime = sessionStorage.getItem("musicTime");

if (savedTime !== null) {
    music.currentTime = parseFloat(savedTime);
}


/* -------------------------
   START MUSIC
------------------------- */

function playMusic() {
    music.play().catch(() => {
        // Browser autoplay blocked — wait for user's tap
    });
}


/* -------------------------
   SAVE MUSIC POSITION
------------------------- */

setInterval(() => {

    if (!music.paused) {
        sessionStorage.setItem(
            "musicTime",
            music.currentTime
        );
    }

}, 500);


/* -------------------------
   SAVE BEFORE PAGE CHANGE
------------------------- */

window.addEventListener("beforeunload", () => {

    sessionStorage.setItem(
        "musicTime",
        music.currentTime
    );

});


/* -------------------------
   INDEX PAGE START
------------------------- */

if (window.location.pathname.endsWith("index.html")) {

    document.addEventListener("click", playMusic, {
        once: true
    });

}


/* -------------------------
   OTHER PAGES
------------------------- */

else {

    playMusic();

    document.addEventListener("click", playMusic, {
        once: true
    });

}
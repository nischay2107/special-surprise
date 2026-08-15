/* =========================
   PAGE 1 - WELCOME
========================= */


/* -------------------------
   TYPEWRITER
------------------------- */

const text =
`I made this little place
just for you. 🌸

Take a moment...
and enjoy the surprise. ❤️`;

const typing = document.getElementById("typing");

let index = 0;

function typeWriter() {

    if (index < text.length) {

        if (text.charAt(index) === "\n") {
            typing.innerHTML += "<br>";
        } else {
            typing.innerHTML += text.charAt(index);
        }

        index++;

        setTimeout(typeWriter, 55);
    }
}

typeWriter();


/* -------------------------
   SAKURA PETALS
------------------------- */

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "petal";
    petal.innerHTML = "🌸";

    petal.style.left =
        Math.random() * 100 + "vw";

    petal.style.fontSize =
        (14 + Math.random() * 14) + "px";

    petal.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document
        .querySelector(".petals")
        .appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 10000);
}


/* Create petals continuously */

setInterval(createPetal, 300);


/* -------------------------
   CONTINUE BUTTON
------------------------- */

const continueBtn =
    document.getElementById("continueBtn");

const music =
    document.getElementById("music");

continueBtn.addEventListener("click", () => {

    /*
       User interaction allows
       the browser to start music.
    */

    music.play().catch(() => {});

    /*
       Go to Page 2:
       Gift Box
    */

    window.location.href = "birthday.html";
});
/* =========================
   BACKGROUND MUSIC
========================= */

const bgMusic = new Audio("khudayakhair.mp3");

bgMusic.loop = true;
bgMusic.volume = 0.6;

if (sessionStorage.getItem("startMusic") === "true") {

    bgMusic.play().then(() => {

        sessionStorage.setItem("musicStarted", "true");

    }).catch(() => {

        console.log("Music waiting for user interaction.");

        document.addEventListener("click", function startMusic() {

            bgMusic.play();

            document.removeEventListener("click", startMusic);

        }, { once: true });

    });
}
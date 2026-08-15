/* =========================================
   ELEMENTS
========================================= */

const introStep = document.getElementById("introStep");
const decorateStep = document.getElementById("decorateStep");
const cakeStep = document.getElementById("cakeStep");

const decorateBtn = document.getElementById("decorateBtn");
const bringCakeBtn = document.getElementById("bringCakeBtn");

const lightBtn = document.getElementById("lightBtn");
const blowText = document.getElementById("blowText");
const cutText = document.getElementById("cutText");

const knife = document.getElementById("knife");
const nextBtn = document.getElementById("nextBtn");

const cake = document.getElementById("cake");
const decorations = document.getElementById("decorations");

const normalCandles = document.querySelectorAll(".normal-candle");
const allFlames = document.querySelectorAll(".normal-candle .flame");

const ageFlame = document.querySelector(".age-flame");


/* =========================================
   STEP SWITCHING
========================================= */

function showStep(step) {

    document.querySelectorAll(".step").forEach(section => {
        section.classList.remove("active");
    });

    step.classList.add("active");
}


/* =========================================
   CREATE DECORATIONS
========================================= */

function createDecorations() {

    decorations.innerHTML = "";

    const items = [
        ["balloon", "6%", "15%"],
        ["balloon", "16%", "55%"],
        ["balloon", "87%", "20%"],
        ["balloon", "78%", "72%"],
        ["balloon", "92%", "50%"],

        ["star", "25%", "12%"],
        ["star", "72%", "13%"],
        ["star", "10%", "78%"],
        ["star", "84%", "82%"],

        ["flower", "42%", "8%"],
        ["flower", "63%", "88%"],
        ["flower", "5%", "45%"],

        ["bow", "90%", "38%"],
        ["bow", "15%", "88%"]
    ];

    items.forEach((item, index) => {

        const element = document.createElement("div");

        element.classList.add(
            "decoration",
            item[0]
        );

        if (item[0] === "balloon") {
            element.innerHTML = "";
        }

        if (item[0] === "star") {
            element.textContent = "⭐";
        }

        if (item[0] === "flower") {
            element.textContent = "🌸";
        }

        if (item[0] === "bow") {
            element.textContent = "🎀";
        }

        element.style.left = item[1];
        element.style.top = item[2];

        /* Different delay = gradual appearance */
        element.style.transitionDelay =
            `${index * 0.08}s`;

        decorations.appendChild(element);
    });
}


/* =========================================
   DECORATE BUTTON
========================================= */

decorateBtn.addEventListener("click", () => {

    showStep(decorateStep);

    createDecorations();

    /* Wait slightly so fade-in is visible */
    requestAnimationFrame(() => {
        decorations.classList.add("show");
    });
});


/* =========================================
   BRING CAKE
========================================= */

bringCakeBtn.addEventListener("click", () => {

    // Decorations ko DON'T hide/remove
    // Woh cake ke saath visible rahengi.

    showStep(cakeStep);

    // Reset cake state
    cake.classList.remove("cut", "cutting");

    knife.classList.add("hidden");
    cutText.classList.add("hidden");
    nextBtn.classList.add("hidden");
    blowText.classList.add("hidden");

    lightBtn.classList.remove("hidden");

    // Candles initially OFF
    document.querySelectorAll(".normal-candle .flame")
        .forEach(flame => {
            flame.classList.add("off");
        });

    ageFlame.classList.add("off");

});


/* =========================================
   LIGHT CANDLES
========================================= */

lightBtn.addEventListener("click", () => {

    /*
     * Light normal candles
     */
    allFlames.forEach(flame => {
        flame.classList.remove("off");
    });

    /*
     * Light 21 candle
     */
    ageFlame.classList.remove("off");

    lightBtn.classList.add("hidden");

    blowText.classList.remove("hidden");

    playSound("light");
});


/* =========================================
   BLOW OUT NORMAL CANDLES
========================================= */

normalCandles.forEach(candle => {

    candle.addEventListener("click", () => {

        const flame =
            candle.querySelector(".flame");

        if (!flame.classList.contains("off")) {

            flame.classList.add("off");

            playSound("blow");

            checkCandles();
        }
    });
});


/* =========================================
   CHECK ALL NORMAL CANDLES
========================================= */

function checkCandles() {

    const remaining =
        document.querySelectorAll(
            ".normal-candle .flame:not(.off)"
        );

    /*
     * Only after ALL normal candles
     * are blown out
     */
    if (remaining.length === 0) {

        setTimeout(() => {

            blowText.classList.add("hidden");

            cutText.classList.remove("hidden");

            knife.classList.remove("hidden");

            startKnife();

        }, 500);
    }
}


/* =========================================
   KNIFE DRAGGING
========================================= */

let dragging = false;
let startX = 0;
let cutStarted = false;

function startKnife() {

    document.addEventListener(
        "pointerdown",
        knifeStart
    );

    document.addEventListener(
        "pointermove",
        knifeMove
    );

    document.addEventListener(
        "pointerup",
        knifeEnd
    );
}


function knifeStart(event) {

    if (cutStarted) return;

    const rect =
        cake.getBoundingClientRect();

    /*
     * Only allow starting drag
     * directly over the cake
     */
    const insideCake =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

    if (!insideCake) return;

    dragging = true;

    startX = event.clientX;

    knife.style.left =
        `${event.clientX}px`;

    knife.style.top =
        `${event.clientY}px`;
}


function knifeMove(event) {

    if (!dragging || cutStarted) return;

    knife.style.left =
        `${event.clientX}px`;

    knife.style.top =
        `${event.clientY}px`;

    /*
     * Horizontal movement across cake
     */
    if (
        Math.abs(event.clientX - startX) > 150
    ) {

        performCut();

    }
}


function knifeEnd() {

    dragging = false;
}


/* =========================================
   CUT CAKE
========================================= */

function performCut() {

    if (cutStarted) return;

    cutStarted = true;
    dragging = false;

    knife.classList.add("hidden");
    cutText.classList.add("hidden");

    cake.classList.add("cut");
    cake.classList.add("cutting");

    playSound("cut");

    setTimeout(() => {

        cake.classList.remove("cutting");

        /*
         * Decorations disappear
         */
        decorations.classList.remove("show");
        decorations.classList.add("hide");

    }, 1100);


    setTimeout(() => {

        nextBtn.classList.remove("hidden");

    }, 1700);
}


/* =========================================
   NEXT BUTTON
========================================= */

nextBtn.addEventListener("click", () => {

    /*
     * Change this to your actual next page.
     */
    window.location.href = "gift.html";

});


/* =========================================
   SIMPLE SOUND EFFECTS
   No external audio files needed.
========================================= */

let audioContext = null;

function getAudio() {

    if (!audioContext) {
        audioContext =
            new (
                window.AudioContext ||
                window.webkitAudioContext
            )();
    }

    return audioContext;
}


function playSound(type) {

    const ctx = getAudio();

    const oscillator =
        ctx.createOscillator();

    const gain =
        ctx.createGain();

    oscillator.connect(gain);
    gain.connect(ctx.destination);


    if (type === "blow") {

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            500,
            ctx.currentTime
        );

        oscillator.frequency.exponentialRampToValueAtTime(
            100,
            ctx.currentTime + 0.25
        );

        gain.gain.setValueAtTime(
            0.15,
            ctx.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            ctx.currentTime + 0.25
        );

        oscillator.start();
        oscillator.stop(
            ctx.currentTime + 0.25
        );
    }


    if (type === "cut") {

        oscillator.type = "sawtooth";

        oscillator.frequency.setValueAtTime(
            180,
            ctx.currentTime
        );

        gain.gain.setValueAtTime(
            0.08,
            ctx.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            ctx.currentTime + 0.4
        );

        oscillator.start();
        oscillator.stop(
            ctx.currentTime + 0.4
        );
    }


    if (type === "light") {

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            350,
            ctx.currentTime
        );

        oscillator.frequency.exponentialRampToValueAtTime(
            700,
            ctx.currentTime + 0.3
        );

        gain.gain.setValueAtTime(
            0.08,
            ctx.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            ctx.currentTime + 0.3
        );

        oscillator.start();
        oscillator.stop(
            ctx.currentTime + 0.3
        );
    }
}
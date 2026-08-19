/* ==============================
   GIFT PAGE JAVASCRIPT
============================== */


/* ------------------------------
   GIFT ELEMENTS
------------------------------ */

const giftBox = document.getElementById("giftBox");

const emojiContainer =
    document.getElementById("emojiContainer");

const emojis =
    document.querySelectorAll(".emoji");

const emojiMessage =
    document.getElementById("emojiMessage");

const finalSection =
    document.getElementById("finalSection");

const nextButton =
    document.getElementById("nextButton");


/* ------------------------------
   EMOJI MESSAGES
------------------------------ */

const emojiMessages = {

    "💅":
        "Yahan tumhari photo hoti... but okay, privacy queen 👑😂",

    "🐣":
        "Yahan bhi tumhari cute si photo hoti... par permission nahi mili 😭",

    "🪷":
        "Yahan tumhari elegant photo hoti... apparently woh bhi confidential hai 😂",

    "🔮":
        "Future dekhne ki koshish ki... photo phir bhi nahi mili 🔮😭",

    "🧿":
        "Photo hoti toh nazar na lag jaaye... waise bhi mili nahi 😂",

    "🧸":
        "Yahan tumhari teddy wali cute photo hoti... but nope 🧸😭",

    "🪞":
        "Mirror bola photo daal do... madam ne privacy bol diya 😭",

    "🎀":
        "Yahan ek pretty photo hoti... obviously woh bhi unavailable 🎀😂",

    "🕊️":
        "Peacefully photo maangi thi... peacefully mana kar diya gaya 🕊️😭",

    "🫧":
        "Photo bubbles ki tarah gayab ho gayi 🫧😂",

    "🪬":
        "Protection toh hai... photo nahi hai 🪬😭",

    "🪸":
        "Yahan bhi tumhari photo hoti... but privacy wins again 🪸😂",

    "🩷":
        "Pink aesthetic + tumhari photo = perfect... sadly second part missing 🩷😭",

    "🤌":
        "Photo nahi mili, taunt toh banta hai 🤌😂",

    "🌸":
        "Yahan tumhari flower-like photo hoti... but madam said NO 🌸😭",

    "🦚":
        "Photo nahi mili toh peacock ko hi model bana diya 🦚😂",

    "🛺":
        "Photo ke liye itna wait kiya... auto bhi aa gaya 🛺😭",

    "🦢":
        "Finally... graceful entry 🦢😂"

};


/* ------------------------------
   OPEN GIFT
------------------------------ */

giftBox.addEventListener("click", function () {

    /* Prevent opening again */

    if (emojiContainer.classList.contains("show")) {
        return;
    }


    /* Show emojis */

    emojiContainer.classList.add("show");


    /* Change instruction */

    document.querySelector(".subtitle").textContent =
        "Okay madam... ab ek-ek karke apne favourite emojis tap karo 😌👇";


    /* Hide TAP ME */

    const tapText =
        document.querySelector(".tap-text");

    tapText.style.opacity = "0";

});


/* ------------------------------
   EMOJI CLICK TRACKING
------------------------------ */

let clickedCount = 0;


emojis.forEach(function (emoji) {

    emoji.addEventListener("click", function () {

        /* Prevent duplicate counting */

        if (emoji.classList.contains("clicked")) {
            return;
        }


        /* Mark as clicked */

        emoji.classList.add("clicked");


        /* Count */

        clickedCount++;


        /* Get emoji */

        const symbol =
            emoji.textContent.trim();


        /* Show its message */

        emojiMessage.textContent =
            emojiMessages[symbol] ||
            "Yahan tumhari photo hoti... but privacy ne rok diya 😂";


        emojiMessage.classList.add("show");


        /* Remove old message */

        setTimeout(function () {

            emojiMessage.classList.remove("show");

        }, 8000);


        /* --------------------------------
           ALL EMOJIS CLICKED
        -------------------------------- */

        if (clickedCount === emojis.length) {

            setTimeout(function () {

                finalSection.style.display = "block";

                /* Scroll smoothly */

                finalSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

            }, 700);

        }

    });

});


/* ------------------------------
   NEXT PAGE
------------------------------ */

nextButton.addEventListener("click", function () {

    window.location.href = "story.html";

});

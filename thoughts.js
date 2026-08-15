const form =
    document.getElementById("thoughtForm");

const successMessage =
    document.getElementById("successMessage");

const nextButton =
    document.getElementById("nextButton");


form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const formData =
        new FormData(form);

    try {

        const response =
            await fetch(form.action, {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });


        if (response.ok) {

            form.style.display = "none";

            successMessage.classList.add("show");

            nextButton.classList.add("show");

        } else {

            alert(
                "Something went wrong 😭 Please try again."
            );

        }

    } catch (error) {

        alert(
            "Unable to submit right now. Please check your internet connection."
        );

    }

});


function goToEnding() {

    window.location.href =
        "ending.html";

}
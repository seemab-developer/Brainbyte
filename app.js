
/*
   BRAINBYTE MASCOT INTERACTION
*/

const mascotTrigger = document.getElementById("mascotTrigger");
const mascotMessage = document.getElementById("mascotMessage");
const closeMessage = document.getElementById("closeMessage");

mascotTrigger.addEventListener("click", () => {

    mascotMessage.classList.toggle("active");

    const isOpen = mascotMessage.classList.contains("active");

    mascotTrigger.setAttribute("aria-expanded", isOpen);

});

closeMessage.addEventListener("click", () => {

    mascotMessage.classList.remove("active");

    mascotTrigger.setAttribute("aria-expanded", "false");

});


/* 
   QUIZ START BUTTON
*/

const launchQuiz = document.getElementById("launchQuiz");

launchQuiz.addEventListener("click", () => {

    // Connect this to your actual quiz page.
    window.location.href = "quiz.html";

});


/*
   FEEDBACK FORM
*/

const feedbackForm = document.getElementById("feedbackForm");
const feedbackStatus = document.getElementById("feedbackStatus");

feedbackForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("feedbackName").value.trim();
    const email = document.getElementById("feedbackEmail").value.trim();
    const message = document.getElementById("feedbackMessage").value.trim();

    if (!name || !email || !message) {

        feedbackStatus.textContent = "Please complete all fields.";
        return;

    }

    feedbackStatus.textContent =
        "Thank you, " + name + "! Your feedback is ready to be submitted.";

    feedbackStatus.style.color = "#f1ff29";

    feedbackForm.reset();

});


/* 
   CLOSE MASCOT POPUP ON OUTSIDE CLICK
*/

document.addEventListener("click", (event) => {

    const widget = document.querySelector(".mascot-widget");

    if (!widget.contains(event.target)) {

        mascotMessage.classList.remove("active");

        mascotTrigger.setAttribute("aria-expanded", "false");

    }

});



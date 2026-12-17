
// Quiz questions and answers are made by 
// ChatGPT and are based on general 
// knowledge about the Solar System.
// The questions cover various aspects 
// of planets, stars, and other celestial objects.



const allQuestions = [
    {
        question: "Which planet is closest to the Sun?",
        options: ["Earth", "Mercury", "Mars", "Venus"],
        answer: 1
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Jupiter", "Venus", "Mars", "Saturn"],
        answer: 2
    },
    {
        question: "Which is the largest planet?",
        options: ["Earth", "Neptune", "Jupiter", "Mercury"],
        answer: 2
    },
    {
        question: "Which planet is famous for its rings?",
        options: ["Mars", "Saturn", "Earth", "Venus"],
        answer: 1
    },
    {
        question: "Which planet is called the Blue Planet?",
        options: ["Earth", "Uranus", "Neptune", "Mercury"],
        answer: 0
    },
    {
        question: "How many planets are in our Solar System?",
        options: ["7", "8", "9", "10"],
        answer: 1
    },
    {
        question: "Which planet has the Great Red Spot?",
        options: ["Mars", "Saturn", "Jupiter", "Venus"],
        answer: 2
    },
    {
        question: "Which is the farthest planet from the Sun?",
        options: ["Uranus", "Saturn", "Neptune", "Jupiter"],
        answer: 2
    },
    {
        question: "What is Earth's natural satellite?",
        options: ["The Sun", "The Moon", "Mars", "Venus"],
        answer: 1
    },
    {
        question: "Which planet rotates on its side?",
        options: ["Earth", "Jupiter", "Uranus", "Mars"],
        answer: 2
    },
    {
        question: "Which planet is the hottest?",
        options: ["Mercury", "Venus", "Mars", "Jupiter"],
        answer: 1
    },
    {
        question: "Which planet is the smallest?",
        options: ["Mars", "Mercury", "Venus", "Earth"],
        answer: 1
    },
    {
        question: "What is the Sun?",
        options: ["A planet", "A moon", "A star", "An asteroid"],
        answer: 2
    },
    {
        question: "Which planet is second from the Sun?",
        options: ["Earth", "Mars", "Venus", "Jupiter"],
        answer: 2
    },
    {
        question: "Which planet is known for its blue-green color?",
        options: ["Mars", "Uranus", "Mercury", "Saturn"],
        answer: 1
    },
    {
        question: "Which planet has the longest day?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: 1
    },
    {
        question: "What is the name of our galaxy?",
        options: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"],
        answer: 1
    },
    {
        question: "Which planet is famous for its Great Red Spot?",
        options: ["Earth", "Jupiter", "Neptune", "Mars"],
        answer: 1
    },
    {
        question: "What is a group of stars forming a pattern called?",
        options: ["Galaxy", "Constellation", "Asteroid", "Orbit"],
        answer: 1
    },
    {
        question: "Which planet has the strongest winds?",
        options: ["Neptune", "Earth", "Mercury", "Mars"],
        answer: 0
    },
    {
        question: "What is the path of a planet around the Sun called?",
        options: ["Axis", "Orbit", "Crater", "Atmosphere"],
        answer: 1
    },
    {
        question: "Which planet is known as the Morning Star?",
        options: ["Venus", "Mars", "Saturn", "Neptune"],
        answer: 0
    },
    {
        question: "What is the main source of energy for Earth?",
        options: ["Moon", "Jupiter", "Sun", "Mars"],
        answer: 2
    },
    {
        question: "What is a space rock that burns in Earth's atmosphere called?",
        options: ["Meteor", "Comet", "Planet", "Satellite"],
        answer: 0
    },
    {
        question: "Which planet is known for its many visible moons?",
        options: ["Mercury", "Saturn", "Venus", "Earth"],
        answer: 1
    },
    {
        question: "What is the name of the force that attracts objects toward each other?",
        options: ["Friction", "Gravity", "Pressure", "Heat"],
        answer: 1
    },
    {
        question: "Which planet is often called Earth's twin because of its similar size?",
        options: ["Mars", "Venus", "Jupiter", "Neptune"],
        answer: 1
    },
    {
        question: "What is the closest star to Earth?",
        options: ["Sirius", "Proxima Centauri", "The Sun", "Polaris"],
        answer: 2
    },
    {
        question: "Which planet has a thick atmosphere mostly made of carbon dioxide?",
        options: ["Venus", "Earth", "Mercury", "Uranus"],
        answer: 0
    },
    {
        question: "What are small rocky objects orbiting the Sun called?",
        options: ["Asteroids", "Stars", "Nebulae", "Galaxies"],
        answer: 0
    },
    {
        question: "Which planet is the third planet from the Sun?",
        options: ["Venus", "Mars", "Earth", "Jupiter"],
        answer: 2
    },
    {
        question: "What is the name of the dwarf planet once considered the ninth planet?",
        options: ["Ceres", "Pluto", "Eris", "Haumea"],
        answer: 1
    },
    {
        question: "What is the surface of the Moon covered with?",
        options: ["Forests", "Oceans", "Dust and rocks", "Ice sheets everywhere"],
        answer: 2
    },
    {
        question: "Which planet has two small moons named Phobos and Deimos?",
        options: ["Mars", "Earth", "Jupiter", "Venus"],
        answer: 0
    },
    {
        question: "What is the center of our Solar System?",
        options: ["Earth", "Jupiter", "The Sun", "Saturn"],
        answer: 2
    },
    {
        question: "Which planet is farthest from Earth in the usual planetary order?",
        options: ["Mercury", "Venus", "Neptune", "Mars"],
        answer: 2
    },
    {
        question: "What is a large cloud of gas and dust in space called?",
        options: ["Nebula", "Crater", "Asteroid", "Orbit"],
        answer: 0
    },
    {
        question: "Which planet has a very faint ring system?",
        options: ["Mars", "Jupiter", "Earth", "Mercury"],
        answer: 1
    },
    {
        question: "What causes day and night on Earth?",
        options: ["Earth's revolution", "Earth's rotation", "The Moon's orbit", "Solar eclipses"],
        answer: 1
    },
    {
        question: "How long does Earth take to orbit the Sun?",
        options: ["24 hours", "30 days", "365 days", "12 hours"],
        answer: 2
    },
    {
        question: "What is the imaginary line through Earth's poles called?",
        options: ["Orbit", "Axis", "Equator", "Meridian"],
        answer: 1
    },
    {
        question: "Which planet is known for its pale blue color?",
        options: ["Mars", "Uranus", "Mercury", "Venus"],
        answer: 1
    },
    {
        question: "What is a comet mainly made of?",
        options: ["Iron and steel", "Ice, dust, and rock", "Liquid water only", "Pure gas"],
        answer: 1
    },
    {
        question: "Which planet has the most massive atmosphere among the rocky planets?",
        options: ["Earth", "Venus", "Mars", "Mercury"],
        answer: 1
    },
    {
        question: "What is the study of space and celestial objects called?",
        options: ["Geology", "Astronomy", "Biology", "Meteorology"],
        answer: 1
    },
    {
        question: "Which planet is the sixth from the Sun?",
        options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
        answer: 1
    },
    {
        question: "What do we call a natural object that orbits a planet?",
        options: ["Star", "Moon", "Comet", "Galaxy"],
        answer: 1
    },
    {
        question: "Which planet has the shortest year?",
        options: ["Mercury", "Earth", "Mars", "Jupiter"],
        answer: 0
    },
    {
        question: "What is the asteroid belt located between?",
        options: ["Earth and Mars", "Mars and Jupiter", "Jupiter and Saturn", "Uranus and Neptune"],
        answer: 1
    },
    {
        question: "What is a light-year used to measure?",
        options: ["Time", "Speed", "Distance", "Brightness"],
        answer: 2
    },
    {
        question: "Which planet is an ice giant?",
        options: ["Earth", "Mars", "Uranus", "Mercury"],
        answer: 2
    },
    {
        question: "What happens when the Moon blocks the Sun from Earth's view?",
        options: ["Lunar eclipse", "Solar eclipse", "Meteor shower", "Aurora"],
        answer: 1
    },
    {
        question: "Which planet is the fourth from the Sun?",
        options: ["Earth", "Mars", "Venus", "Saturn"],
        answer: 1
    },
    {
        question: "What is the bright tail of a comet mainly caused by?",
        options: ["Earth's gravity", "Solar radiation and solar wind", "Moonlight", "Planetary rings"],
        answer: 1
    },
    {
        question: "Which planet has a rotation period of about 10 hours?",
        options: ["Jupiter", "Venus", "Earth", "Neptune"],
        answer: 0
    }

];

// HTML elements
const questionCount = document.getElementById("questionCount");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const feedback = document.getElementById("feedback");
const scoreText = document.getElementById("scoreText");
const nextButton = document.getElementById("nextButton");
const progressBar = document.getElementById("progressBar");

const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");
const restartButton = document.getElementById("restartButton");

// Game variables
let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;

// Select random 10 questions
function getRandomQuestions() {
    let shuffled = allQuestions.slice();

    shuffled.sort(function () {
        return Math.random() - 0.5;
    });

    return shuffled.slice(0, 10);
}

// Start game
function startQuiz() {
    questions = getRandomQuestions();

    currentQuestion = 0;
    score = 0;

    quizBox.style.display = "block";
    resultBox.style.display = "none";

    scoreText.textContent = "Score: 0";

    loadQuestion();
}

// Show question
function loadQuestion() {
    answered = false;

    feedback.textContent = "";
    feedback.className = "";

    nextButton.disabled = true;

    let current = questions[currentQuestion];

    questionCount.textContent =
        "Question " + (currentQuestion + 1) + " of 10";

    questionText.textContent = current.question;

    progressBar.style.width =
        ((currentQuestion + 1) / 10) * 100 + "%";

    answerOptions.innerHTML = "";

    for (let i = 0; i < current.options.length; i++) {
        let button = document.createElement("button");

        button.textContent = current.options[i];
        button.className = "answer-btn";

        button.addEventListener("click", function () {
            checkAnswer(i, button);
        });

        answerOptions.appendChild(button);
    }
}

// Check selected answer
function checkAnswer(selectedAnswer, selectedButton) {
    if (answered === true) {
        return;
    }

    answered = true;

    let correctAnswer = questions[currentQuestion].answer;

    let buttons = answerOptions.children;

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    if (selectedAnswer === correctAnswer) {
        score++;

        selectedButton.classList.add("correct");

        feedback.textContent = "Correct Answer! Well done.";
        feedback.className = "correct-feedback";
    } else {
        selectedButton.classList.add("wrong");

        buttons[correctAnswer].classList.add("correct");

        feedback.textContent =
            "Wrong Answer! Correct answer: " +
            questions[currentQuestion].options[correctAnswer];

        feedback.className = "wrong-feedback";
    }

    scoreText.textContent = "Score: " + score;

    nextButton.disabled = false;
}

// Next question
nextButton.addEventListener("click", function () {
    if (answered === false) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

// Show result
function showResult() {
    quizBox.style.display = "none";
    resultBox.style.display = "block";

    finalScore.textContent = score + " / 10";

    if (score === 10) {
        resultMessage.textContent = "Excellent! Perfect Score!";
    } else if (score >= 7) {
        resultMessage.textContent = "Great Job! You know your Solar System.";
    } else if (score >= 5) {
        resultMessage.textContent = "Good work! Keep practicing.";
    } else {
        resultMessage.textContent = "Keep learning and try again!";
    }
}

// Restart game
restartButton.addEventListener("click", function () {
    startQuiz();
});

// Run game
startQuiz();

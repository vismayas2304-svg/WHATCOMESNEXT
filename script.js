// ================================
// GAME QUESTIONS
// ================================

const levels = [

    {
        name: "Level 1 🌱",
        questions: [

            {
                question: "You wake up in the morning. What comes next?",
                emoji: "🌞",
                options: [
                    "Brush your teeth",
                    "Go to sleep",
                    "Eat dinner",
                    "Go swimming"
                ],
                answer: "Brush your teeth"
            },

            {
                question: "You have finished brushing your teeth. What comes next?",
                emoji: "🪥",
                options: [
                    "Put on your clothes",
                    "Go to bed",
                    "Eat ice cream",
                    "Take a bath at night"
                ],
                answer: "Put on your clothes"
            },

            {
                question: "You are wearing your clothes. What comes next?",
                emoji: "👕",
                options: [
                    "Have breakfast",
                    "Go to sleep",
                    "Brush your teeth again",
                    "Take a nap"
                ],
                answer: "Have breakfast"
            },

            {
                question: "You have finished breakfast. What might you do next?",
                emoji: "🍳",
                options: [
                    "Go to school",
                    "Go to bed",
                    "Eat dinner",
                    "Take a bath at night"
                ],
                answer: "Go to school"
            }

        ]
    },

    {
        name: "Level 2 ⭐",
        questions: [

            {
                question: "You come home from school. What might you do first?",
                emoji: "🏠",
                options: [
                    "Take off your shoes",
                    "Go swimming",
                    "Go to school",
                    "Go to sleep forever"
                ],
                answer: "Take off your shoes"
            },

            {
                question: "You are hungry after school. What might you do?",
                emoji: "🍎",
                options: [
                    "Have a snack",
                    "Brush your hair",
                    "Go to bed immediately",
                    "Put on school uniform"
                ],
                answer: "Have a snack"
            },

            {
                question: "It is time for a bath. What do you do after the bath?",
                emoji: "🛁",
                options: [
                    "Dry yourself",
                    "Go to school",
                    "Eat breakfast",
                    "Put on wet clothes"
                ],
                answer: "Dry yourself"
            },

            {
                question: "It is bedtime. What might you do before sleeping?",
                emoji: "🌙",
                options: [
                    "Put on pajamas",
                    "Go to school",
                    "Eat lunch",
                    "Play outside all night"
                ],
                answer: "Put on pajamas"
            }

        ]
    },

    {
        name: "Level 3 🏆",
        questions: [

            {
                question: "You accidentally spill some water. What should you do next?",
                emoji: "💧",
                options: [
                    "Clean it up",
                    "Leave it on the floor",
                    "Run away",
                    "Make it bigger"
                ],
                answer: "Clean it up"
            },

            {
                question: "Your hands are dirty before eating. What should you do?",
                emoji: "👐",
                options: [
                    "Wash your hands",
                    "Start eating",
                    "Go to sleep",
                    "Play with the food"
                ],
                answer: "Wash your hands"
            },

            {
                question: "You are finished eating your meal. What can you do next?",
                emoji: "🍽️",
                options: [
                    "Put away your plate",
                    "Throw the plate",
                    "Start sleeping on the table",
                    "Go swimming with the plate"
                ],
                answer: "Put away your plate"
            },

            {
                question: "You are going outside to play. What should you do first?",
                emoji: "🌳",
                options: [
                    "Put on your shoes",
                    "Take off all your clothes",
                    "Go back to sleep",
                    "Brush your teeth"
                ],
                answer: "Put on your shoes"
            }

        ]
    }

];


// ================================
// GAME VARIABLES
// ================================

let currentLevel = 0;
let currentQuestion = 0;
let score = 0;
let answered = false;
let voiceEnabled = true;


// ================================
// GET HTML ELEMENTS
// ================================

const levelElement = document.getElementById("level");
const progressElement = document.getElementById("progress");
const questionElement = document.getElementById("question");
const characterElement = document.getElementById("character");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const scoreElement = document.getElementById("score");
const progressFill = document.getElementById("progress-fill");

const speakButton = document.getElementById("speak-button");
const muteButton = document.getElementById("mute-button");

const nextButton = document.getElementById("next-button");


// ================================
// SHOW QUESTION
// ================================

function showQuestion() {

    const level = levels[currentLevel];

    const question = level.questions[currentQuestion];

    levelElement.textContent = level.name;

    progressElement.textContent =
        `Question ${currentQuestion + 1} of ${level.questions.length}`;

    questionElement.textContent = question.question;

    characterElement.textContent = question.emoji;

    feedbackElement.textContent =
        "Choose an answer. Take your time!";

    scoreElement.textContent =
        `⭐ Score: ${score}`;

    const progress =
        ((currentQuestion + 1) / level.questions.length) * 100;

    progressFill.style.width = progress + "%";


    // Clear old answers

    optionsElement.innerHTML = "";


    // Create answer buttons

    question.options.forEach(function(option) {

        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function() {

            checkAnswer(option);

        });

        optionsElement.appendChild(button);

    });


    answered = false;

    nextButton.disabled = true;

    nextButton.textContent = "Next Question →";


    // Automatically speak the question

    setTimeout(function() {

        speakQuestion();

    }, 500);
}


// ================================
// VOICE FUNCTION
// ================================

function speakQuestion() {

    if (!voiceEnabled) {
        return;
    }

    if (!("speechSynthesis" in window)) {

        alert("Voice is not supported in this browser.");

        return;

    }

    window.speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(questionElement.textContent);

    speech.lang = "en-US";

    speech.rate = 0.8;

    speech.pitch = 1;

    speech.volume = 1;

    window.speechSynthesis.speak(speech);
}


// ================================
// MUTE / UNMUTE
// ================================

function toggleVoice() {

    voiceEnabled = !voiceEnabled;

    if (!voiceEnabled) {

        window.speechSynthesis.cancel();

        muteButton.textContent = "🔊 Voice Off";

    } else {

        muteButton.textContent = "🔇 Mute Voice";

        speakQuestion();

    }
}


// ================================
// CHECK ANSWER
// ================================

function checkAnswer(selectedAnswer) {

    if (answered) {
        return;
    }

    const question =
        levels[currentLevel].questions[currentQuestion];

    const buttons =
        document.querySelectorAll("#options button");


    if (selectedAnswer === question.answer) {

        score++;

        feedbackElement.textContent =
            "Wonderful! You got it! 🎉";

    } else {

        feedbackElement.textContent =
            "Good try! The answer is " +
            question.answer +
            ". 💙";

    }


    answered = true;


    // Disable all answers

    buttons.forEach(function(button) {

        button.disabled = true;

    });


    scoreElement.textContent =
        `⭐ Score: ${score}`;

    nextButton.disabled = false;


    if (
        currentQuestion ===
        levels[currentLevel].questions.length - 1
    ) {

        nextButton.textContent = "Finish Level →";

    }

}


// ================================
// NEXT QUESTION
// ================================

function nextQuestion() {

    if (!answered) {
        return;
    }


    currentQuestion++;


    // More questions in this level

    if (
        currentQuestion <
        levels[currentLevel].questions.length
    ) {

        showQuestion();

        return;

    }


    // Move to next level

    currentLevel++;


    if (currentLevel >= levels.length) {

        showFinalResult();

        return;

    }


    currentQuestion = 0;

    showQuestion();

}


// ================================
// FINAL RESULT
// ================================

function showFinalResult() {

    window.speechSynthesis.cancel();

    document.querySelector(".game-container").innerHTML = `

        <h1>🏆 Amazing Work!</h1>

        <div class="character">
            🌟
        </div>

        <h2>
            You completed all 3 levels!
        </h2>

        <p style="margin: 20px;">
            Your final score is
            <strong>${score} out of 12</strong>.
        </p>

        <p style="margin: 20px;">
            Great job learning what comes next! 💙
        </p>

        <button
            class="next-button"
            id="restart-button">
            🔄 Play Again
        </button>

    `;


    document
        .getElementById("restart-button")
        .addEventListener("click", restartGame);
}


// ================================
// RESTART GAME
// ================================

function restartGame() {

    currentLevel = 0;

    currentQuestion = 0;

    score = 0;

    answered = false;

    voiceEnabled = true;

    location.reload();

}


// ================================
// BUTTON EVENTS
// ================================

speakButton.addEventListener(
    "click",
    speakQuestion
);

muteButton.addEventListener(
    "click",
    toggleVoice
);

nextButton.addEventListener(
    "click",
    nextQuestion
);


// ================================
// START GAME
// ================================

showQuestion();
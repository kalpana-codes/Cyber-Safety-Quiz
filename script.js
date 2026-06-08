const questions = [
    {
        question: "Should you share your password with friends?",
        answers: ["Yes", "No", "Sometimes", "Only best friends"],
        correct: 1
    },
    {
        question: "Which password is the strongest?",
        answers: ["123456", "password", "MyDog123", "A@9xK!2mP"],
        correct: 3
    },
    {
        question: "What is phishing?",
        answers: ["A cyber scam", "A video game", "A search engine", "A mobile app"],
        correct: 0
    },
    {
        question: "Should you click unknown links in emails?",
        answers: ["Always", "Never", "Sometimes", "Only at night"],
        correct: 1
    },
    {
        question: "What should you do if a stranger asks for personal information online?",
        answers: ["Share it", "Ignore and report", "Send photos", "Give password"],
        correct: 1
    },
    {
    question: "What should you do before downloading a file?",
    answers: ["Check the source", "Download immediately", "Share it first", "Ignore warnings"],
    correct: 0
},
{
    question: "Which website is more secure?",
    answers: ["http://example.com", "https://example.com", "ftp://example.com", "mail://example.com"],
    correct: 1
},
{
    question: "What should you do with suspicious emails?",
    answers: ["Open them", "Reply quickly", "Report and delete", "Forward to everyone"],
    correct: 2
},
{
    question: "Why should you update software?",
    answers: ["For security", "To slow device", "To delete files", "No reason"],
    correct: 0
},
{
    question: "What is two-factor authentication?",
    answers: ["Extra security step", "A virus", "A game", "An email"],
    correct: 0
}
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;
function startTimer() {
    clearInterval(timer);

    timeLeft = 15;

    document.getElementById("timer").innerText =
        "Time Left: " + timeLeft + "s";

    timer = setInterval(() => {
        timeLeft--;

        document.getElementById("timer").innerText =
            "Time Left: " + timeLeft + "s";

        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}
function loadQuestion() {
    document.getElementById("next-btn").disabled = true;
    startTimer();
    document.getElementById("progress").innerText =
"Question " + (currentQuestion + 1) + " of " + questions.length;
document.getElementById("progress-fill").style.width =
((currentQuestion + 1) / questions.length) * 100 + "%";

    const questionBox = document.getElementById("question");
    const answersBox = document.getElementById("answers");

    questionBox.innerText = questions[currentQuestion].question;
    answersBox.innerHTML = "";

    questions[currentQuestion].answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.innerText = answer;
        button.classList.add("answer-btn");

        button.onclick = function () {

            const allButtons = document.querySelectorAll(".answer-btn");

            allButtons.forEach(btn => btn.disabled = true);
            clearInterval(timer);
      document.getElementById("next-btn").disabled = false;
            if (index === questions[currentQuestion].correct) {
                button.style.backgroundColor = "green";
                button.innerText += " ✔ Correct";
                score++;
            } else {
                button.style.backgroundColor = "red";
                button.innerText += " ✖ Wrong";

                allButtons[questions[currentQuestion].correct].style.backgroundColor = "green";
                allButtons[questions[currentQuestion].correct].innerText += " ✔ Correct";
            }
    
        };

        answersBox.appendChild(button);
    });
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    document.getElementById("footer-text").style.display = "none";
    document.getElementById("timer").style.display = "none";
document.getElementById("progress-bar").style.display = "none";
    let percentage = Math.round((score / questions.length) * 100);
    let message = "";

    if (percentage >= 90) {
        message = "🌟 Excellent!";
    } else if (percentage >= 70) {
        message = "👍 Good Job!";
    } else if (percentage >= 50) {
        message = "🙂 Keep Learning!";
    } else {
        message = "📚 Practice More!";
    }

    document.getElementById("progress").innerText = "";
    document.getElementById("question").innerHTML = "🎉 Quiz Completed!";
    document.getElementById("answers").innerHTML = "";

    document.getElementById("score").innerHTML =
        "🏆 Your Score: " + score + "/" + questions.length +
        "<br><br>📊 Percentage: " + percentage + "%" +
        "<br><br>" + message +
        "<br><br><button onclick='restartQuiz()'>Play Again</button>";

    document.getElementById("next-btn").style.display = "none";
}

function restartQuiz() {
    document.getElementById("timer").style.display = "block";
document.getElementById("progress-bar").style.display = "block";
    currentQuestion = 0;
    score = 0;

    document.getElementById("score").innerHTML = "";
    document.getElementById("next-btn").style.display = "inline-block";

    loadQuestion();
}

loadQuestion();

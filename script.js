const quiz = [
    {
        question: "What is HTML?",
        options: ["Programming Language", "Markup Language", "Database", "OS"],
        answer: 1
    },
    {
        question: "CSS is used for?",
        options: ["Logic", "Design", "Database", "Backend"],
        answer: 1
    },
    {
        question: "JS stands for?",
        options: ["JavaSource", "JavaScript", "JustStyle", "None"],
        answer: 1
    },
    {
        question: "Which is frontend?",
        options: ["HTML", "Node.js", "MongoDB", "Python"],
        answer: 0
    }
];

let current = 0;
let score = 0;
let time = 10;
let timer;

function loadQuestion() {
    let q = quiz[current];

    document.getElementById("progress").innerText =
        `Question ${current + 1} / ${quiz.length}`;

    document.getElementById("question").innerText = q.question;

    let optionsHTML = "";
    q.options.forEach((opt, i) => {
        optionsHTML += `<div class="option" onclick="checkAnswer(${i}, this)">${opt}</div>`;
    });

    document.getElementById("options").innerHTML = optionsHTML;

    startTimer();
}

function startTimer() {
    time = 10;
    document.getElementById("timer").innerText = "⏳ " + time;

    clearInterval(timer);
    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = "⏳ " + time;

        if (time === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer(selected, element) {
    clearInterval(timer);

    let correct = quiz[current].answer;
    let options = document.querySelectorAll(".option");

    options.forEach((opt, i) => {
        opt.onclick = null;

        if (i === correct) opt.classList.add("correct");
        if (i === selected && selected !== correct) opt.classList.add("wrong");
    });

    if (selected === correct) score++;
}

function nextQuestion() {
    current++;

    if (current < quiz.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    let message = "";

    if (score === quiz.length) message = "🔥 Excellent!";
    else if (score >= 2) message = "👍 Good Job!";
    else message = "😅 Try Again!";

    document.querySelector(".quiz-box").innerHTML = `
        <h2>🎉 Score: ${score}/${quiz.length}</h2>
        <h3>${message}</h3>
        <button onclick="location.reload()">Restart</button>
    `;
}

loadQuestion();
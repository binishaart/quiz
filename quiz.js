const questions = [
    {
        question: "Which data structure uses LIFO?",
        options: ["Queue", "Stack", "Array", "Tree"],
        answer: "Stack"
    },
    {
        question: "Time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
        answer: "O(log n)"
    },
    {
        question: "Which protocol is used for secure web browsing?",
        options: ["HTTP", "FTP", "SMTP", "HTTPS"],
        answer: "HTTPS"
    },
    {
        question: "Which sorting algorithm is fastest on average?",
        options: ["Bubble", "Selection", "Quick", "Insertion"],
        answer: "Quick"
    },
    {
        question: "Which keyword creates a constant in JavaScript?",
        options: ["var", "let", "const", "static"],
        answer: "const"
    }
];

// RANDOM QUESTIONS (max 20)
const selectedQuestions = questions
    .sort(() => 0.5 - Math.random())
    .slice(0, 20);

const quizContainer = document.getElementById("quiz-container");

// LOAD QUESTIONS
selectedQuestions.forEach((q, index) => {
    const box = document.createElement("div");
    box.className = "question-box";

    box.innerHTML = `
        <div class="question-text">
            ${index + 1}. ${q.question}
        </div>
        <div class="options">
            ${q.options.map(opt => `
                <label>
                    <input type="radio" name="q${index}" value="${opt}">
                    ${opt}
                </label>
            `).join("")}
        </div>
    `;

    quizContainer.appendChild(box);
});

// ================= TIMER LOGIC =================

let timeLeft = 120; // 2 minutes
const timerElement = document.getElementById("timer");

const timerInterval = setInterval(() => {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timerElement.textContent =
        `⏱️ Time Left: ${minutes.toString().padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`;

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        alert("⏰ Time's up! Submitting your quiz.");
        submitQuiz();
    }

    timeLeft--;
}, 1000);

// ================= SUBMIT =================

function submitQuiz() {
    clearInterval(timerInterval);

    let score = 0;

    selectedQuestions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === q.answer) {
            score++;
        }
    });

    // Save score in localStorage
    localStorage.setItem('quizScore', score);
    localStorage.setItem('quizTotal', selectedQuestions.length);

    // Redirect to score page
    window.location.href = "score.html";
}


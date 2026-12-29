
const questions = [
    {
        question: "1. What is Phishing?",
        options: [
            "A type of cyber attack",
            "A computer game",
            "An antivirus software",
            "A programming language"
        ],
        answer: 0,
        explanation: "Phishing is a cyber attack in which criminals trick people into sharing confidential information."
    },
    {
        question: "2. Should you share your OTP with anyone?",
        options: [
            "Yes, always",
            "Only with friends",
            "No, never",
            "Only on phone"
        ],
        answer: 2,
        explanation: "An OTP is private. Never share it with anyone, even if they claim to be from a bank."
    },
    {
        question: "3. What should you do with an unknown link?",
        options: [
            "Click immediately",
            "Share with friends",
            "Check it carefully before opening",
            "Enter your password"
        ],
        answer: 2,
        explanation: "Always verify the sender and destination of a link before opening it."
    },
    {
        question: "4. Which is a common sign of phishing?",
        options: [
            "Strong passwords",
            "Urgent messages asking for personal details",
            "Normal website browsing",
            "Official security updates"
        ],
        answer: 1,
        explanation: "Phishing messages often create urgency to pressure people into sharing sensitive information."
    },
    {
        question: "5. What is Two-Factor Authentication?",
        options: [
            "A type of virus",
            "An extra layer of account security",
            "A social media app",
            "Computer hardware"
        ],
        answer: 1,
        explanation: "Two-Factor Authentication adds an extra verification step when you sign in."
    },
    {
        question: "6. What is Smishing?",
        options: [
            "Phishing through SMS messages",
            "Phishing through email",
            "A computer virus",
            "A secure payment method"
        ],
        answer: 0,
        explanation: "Smishing is phishing performed through SMS or text messages."
    },
    {
        question: "7. What should you check before entering your password on a website?",
        options: [
            "Website colour",
            "Number of images",
            "Official website address and security",
            "Font size"
        ],
        answer: 2,
        explanation: "Verify the exact website address and ensure you are using the genuine service."
    },
    {
        question: "8. What is Social Engineering?",
        options: [
            "Building software",
            "Manipulating people to reveal confidential information",
            "Creating websites",
            "Installing antivirus"
        ],
        answer: 1,
        explanation: "Social engineering uses manipulation and deception to influence people into sharing information."
    },
    {
        question: "9. You receive a bank message asking you to verify your account through an unknown link. What should you do?",
        options: [
            "Click the link",
            "Reply with your OTP",
            "Contact the bank through official channels",
            "Forward the message"
        ],
        answer: 2,
        explanation: "Never trust unexpected banking links. Contact your bank through its official app or verified contact details."
    },
    {
        question: "10. What should you do if you enter your password on a phishing website?",
        options: [
            "Do nothing",
            "Change your password immediately and secure your account",
            "Share the link",
            "Turn off your computer"
        ],
        answer: 1,
        explanation: "Change the exposed password immediately, secure your account and check for suspicious activity."
    }
];

let currentQuestion = 0;
let score = 0;
let quizFinished = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizFinished = false;

    document.getElementById("score-display").textContent = "Score: 0";
    document.getElementById("progress-bar").style.width = "0%";

    showQuestion();
}

function showQuestion() {
    const quizArea = document.getElementById("quiz-area");
    const questionCount = document.getElementById("question-count");
    const progressBar = document.getElementById("progress-bar");

    if (currentQuestion >= questions.length) {
        showResult();
        return;
    }

    const q = questions[currentQuestion];

    questionCount.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    quizArea.innerHTML = `
        <h3>${q.question}</h3>

        <div class="quiz-options">
            ${q.options.map((option, index) => `
                <button onclick="checkAnswer(${index})">
                    ${option}
                </button>
            `).join("")}
        </div>

        <p>Choose the correct answer.</p>
    `;
}

function checkAnswer(selected) {
    if (quizFinished) return;

    const q = questions[currentQuestion];
    const quizArea = document.getElementById("quiz-area");
    const buttons = quizArea.querySelectorAll(".quiz-options button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    const isCorrect = selected === q.answer;

    if (isCorrect) {
        score++;
    }

    document.getElementById("score-display").textContent =
        `Score: ${score}`;

    const feedback = document.createElement("div");
    feedback.className = "quiz-feedback";

    feedback.innerHTML = `
        <strong>${isCorrect ? "Correct Answer!" : "Incorrect Answer!"}</strong>
        <p>${q.explanation}</p>
        <button id="next-question-btn">
            ${currentQuestion === questions.length - 1 ? "See Result" : "Next Question"}
        </button>
    `;

    quizArea.appendChild(feedback);

    document.getElementById("next-question-btn").addEventListener("click", () => {
        currentQuestion++;
        showQuestion();
    });
}

function showResult() {
    quizFinished = true;

    const quizArea = document.getElementById("quiz-area");
    const questionCount = document.getElementById("question-count");
    const progressBar = document.getElementById("progress-bar");

    questionCount.textContent = "Quiz Completed!";
    progressBar.style.width = "100%";

    let message = "";

    if (score >= 8) {
        message = "Excellent! You are a Cyber Safety Champion!";
    } else if (score >= 5) {
        message = "Good Job! Keep improving your knowledge.";
    } else {
        message = "Keep Practicing! Learn more about Cyber Security.";
    }

    quizArea.innerHTML = `
        <h3>Congratulations! Quiz Completed.</h3>
        <h2>Your Score: ${score} / ${questions.length}</h2>
        <p>${message}</p>
        <button onclick="startQuiz()">Try Again</button>
    `;
}

function showWarnings() {
    const warnings = document.getElementById("warnings");

    warnings.innerHTML = `
        <h3>Warning Signs Found!</h3>
        <ul>
            <li>Urgent and threatening language.</li>
            <li>Generic greeting like Dear User.</li>
            <li>Pressure to verify the account immediately.</li>
            <li>Suspicious sender email address.</li>
            <li>Unexpected request for personal information.</li>
        </ul>
        <p><strong>Safety Tip:</strong> Never share your password, OTP or banking details.</p>
    `;
}

function checkWebsite() {
    const result = document.getElementById("website-result");

    result.innerHTML = `
        <h3>Suspicious Example Detected!</h3>
        <ul>
            <li>The example uses an unusual domain name.</li>
            <li>The address uses HTTP instead of HTTPS.</li>
            <li>The website identity has not been verified.</li>
        </ul>
        <p><strong>Safety Tip:</strong> This is a demonstration example, not a live website scan. Always verify a website through its official address. HTTPS alone does not guarantee safety.</p>
    `;
}

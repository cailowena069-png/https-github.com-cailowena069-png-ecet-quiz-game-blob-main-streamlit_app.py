const quizData = [
  {
    question: "What is 7 × 8?",
    options: {
      A: "54",
      B: "56",
      C: "58",
      D: "60"
    },
    answer: "B"
  },
  {
    question: "Which gas is essential for photosynthesis?",
    options: {
      A: "Oxygen",
      B: "Hydrogen",
      C: "Carbon Dioxide",
      D: "Nitrogen"
    },
    answer: "C"
  },
  {
    question: "Solve: 15 ÷ 3 = ?",
    options: {
      A: "5",
      B: "6",
      C: "4",
      D: "3"
    },
    answer: "A"
  },
  {
    question: "What is the chemical symbol for water?",
    options: {
      A: "O2",
      B: "H2O",
      C: "CO2",
      D: "HO"
    },
    answer: "B"
  },
  {
    question: "The Earth revolves around the ____?",
    options: {
      A: "Moon",
      B: "Sun",
      C: "Mars",
      D: "Venus"
    },
    answer: "B"
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  questionEl.innerText = quizData[currentQuestion].question;
  optionsEl.innerHTML = "";

  for (let key in quizData[currentQuestion].options) {
    const button = document.createElement("button");
    button.innerText = key + ": " + quizData[currentQuestion].options[key];
    button.classList.add("optionBtn");
    button.onclick = () => selectOption(key, button);
    optionsEl.appendChild(button);
  }
}

function selectOption(selected, btn) {
  const correct = quizData[currentQuestion].answer;

  if (selected === correct) {
    score++;
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
    // Highlight correct option
    document.querySelectorAll(".optionBtn").forEach(b => {
      if (b.innerText.startsWith(correct + ":")) {
        b.classList.add("correct");
      }
    });
  }

  // Disable all buttons
  document.querySelectorAll(".optionBtn").forEach(b => b.disabled = true);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quizBox").style.display = "none";
  document.getElementById("resultBox").style.display = "block";
  document.getElementById("score").innerText = score;
  document.getElementById("total").innerText = quizData.length;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("resultBox").style.display = "none";
  document.getElementById("quizBox").style.display = "block";
  loadQuestion();
}

// Load first question
loadQuestion();
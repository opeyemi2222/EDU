const quizzes = {
  business: [
    { question: "What is business?", options: ["Buying and selling", "Sleeping", "Driving", "Cooking"], answer: "Buying and selling" },
    { question: "Which is a form of business?", options: ["School", "Partnership", "Hospital", "Church"], answer: "Partnership" },
    { question: "Office practice deals with?", options: ["Cooking", "Office work", "Sports", "Music"], answer: "Office work" },
    { question: "Trade involves?", options: ["Buying & selling", "Sleeping", "Reading", "Dancing"], answer: "Buying & selling" },
    { question: "A sole trader is?", options: ["One owner business", "Government", "School", "Bank"], answer: "One owner business" }
  ],

  math: [
    { question: "2 + 2 = ?", options: ["3", "4", "5", "6"], answer: "4" },
    { question: "5 × 2 = ?", options: ["10", "12", "8", "15"], answer: "10" },
    { question: "10 ÷ 2 = ?", options: ["3", "5", "6", "2"], answer: "5" },
    { question: "3 + 7 = ?", options: ["10", "9", "11", "8"], answer: "10" },
    { question: "6 × 3 = ?", options: ["18", "12", "15", "20"], answer: "18" }
  ],

  english: [
    { question: "Noun is?", options: ["Action word", "Name of person/place", "Adverb", "Verb"], answer: "Name of person/place" },
    { question: "Verb means?", options: ["Name", "Action", "Thing", "Place"], answer: "Action" },
    { question: "Past tense of go?", options: ["Gone", "Went", "Going", "Go"], answer: "Went" }
  ],

  science: [
    { question: "Water formula?", options: ["H2O", "CO2", "O2", "NaCl"], answer: "H2O" },
    { question: "Sun is a?", options: ["Planet", "Star", "Moon", "Comet"], answer: "Star" },
    { question: "Plants need?", options: ["Plastic", "Food", "Sunlight", "Metal"], answer: "Sunlight" }
  ]
};

let subjects = ["business", "math", "english", "science"];
let subjectIndex = 0;

let currentSubject = subjects[subjectIndex];
let quizData = shuffleArray([...quizzes[currentSubject]]);

let currentQuestion = 0;
let score = 0;

const quizContainer = document.getElementById("quiz-container");
const nextBtn = document.getElementById("nextBtn");
const result = document.getElementById("result");

// 🔀 Shuffle function (random questions)
function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}

function loadQuestion() {
  const q = quizData[currentQuestion];

  quizContainer.innerHTML = `
    <h5>${q.question}</h5>
    ${q.options.map(option => `
      <div>
        <input type="radio" name="option" value="${option}"> ${option}
      </div>
    `).join("")}
  `;
}

function loadNextSubject() {
  subjectIndex++;

  if (subjectIndex >= subjects.length) {
    quizContainer.innerHTML = "";
    nextBtn.style.display = "none";
    result.innerHTML = `🎉 Quiz Completed! Final Score: ${score}`;
    return;
  }

  currentSubject = subjects[subjectIndex];
  quizData = shuffleArray([...quizzes[currentSubject]]);
  currentQuestion = 0;

  loadQuestion();
}

nextBtn.onclick = () => {
  const selected = document.querySelector('input[name="option"]:checked');

  if (!selected) {
    alert("Please select an answer!");
    return;
  }

  if (selected.value === quizData[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    loadNextSubject();
  }
};

loadQuestion();
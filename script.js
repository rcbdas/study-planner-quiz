const startBtn = document.getElementById("startBtn");
const subjectSelect = document.getElementById("subject");
const quizSection = document.getElementById("quizSection");
const questionsDiv = document.getElementById("questions");
const submitBtn = document.getElementById("submitBtn");
const quizTitle = document.getElementById("quizTitle");
const resultSection = document.getElementById("resultSection");
const scoreDisplay = document.getElementById("scoreDisplay");
const saveBtn = document.getElementById("saveBtn");

let currentSubject = "";
let questions = [];
let score = 0;

// when Start Quiz clicked
startBtn.addEventListener("click", () => {
  currentSubject = subjectSelect.value;
  if (!currentSubject) {
    alert("Please select a subject!");
    return;
  }

  generateQuestions(currentSubject);
});

function generateQuestions(subject) {
  // --- Question Bank ---
  const pool = {
    Java: [
      { q: "Which keyword is used to inherit a class in Java?", a: "extends" },
      { q: "Which method is the entry point in Java?", a: "main" },
      { q: "What is the size of int in Java?", a: "4" },
      { q: "Which OOP principle is achieved by method overloading?", a: "Polymorphism" },
    ],
    SQL: [
      { q: "Which command is used to remove a table?", a: "DROP" },
      { q: "Which SQL clause filters records?", a: "WHERE" },
      { q: "What does DML stand for?", a: "Data Manipulation Language" },
      { q: "Which function returns number of rows?", a: "COUNT" },
    ],
    JavaScript: [
      { q: "Which keyword declares a variable?", a: "let" },
      { q: "What is 'typeof null'?", a: "object" },
      { q: "Which method converts JSON to object?", a: "parse" },
      { q: "Which symbol is used for comments?", a: "//" },
    ],
    HTML: [
      { q: "What does HTML stand for?", a: "HyperText Markup Language" },
      { q: "Which tag defines a hyperlink?", a: "a" },
      { q: "Which tag is used for line break?", a: "br" },
      { q: "Which tag creates a table?", a: "table" },
    ],
    CSS: [
      { q: "Which property changes text color?", a: "color" },
      { q: "Which property sets background color?", a: "background-color" },
      { q: "How to center text horizontally?", a: "text-align" },
      { q: "Which property changes font?", a: "font-family" },
    ]
  };

  questions = pool[subject];
  if (!questions) {
    alert("No questions found for this subject!");
    return;
  }

  displayQuestions();
}

function displayQuestions() {
  quizTitle.textContent = `Quiz: ${currentSubject}`;
  quizSection.classList.remove("hidden");
  questionsDiv.innerHTML = "";

  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p><b>Q${i + 1}:</b> ${q.q}</p>
      <input type="text" id="ans${i}" placeholder="Your answer" style="width:100%;margin-bottom:8px;">
    `;
    questionsDiv.appendChild(div);
  });
}

// --- SUBMIT ---
submitBtn.addEventListener("click", () => {
  score = 0;
  questions.forEach((q, i) => {
    const ans = document.getElementById(`ans${i}`).value.trim().toLowerCase();
    if (ans === q.a.toLowerCase()) {
      score++;
    }
  });

  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  scoreDisplay.textContent = `You scored ${score} / ${questions.length}`;
});

// --- SAVE (link to Google Sheet later) ---
saveBtn?.addEventListener("click", async () => {
  const data = {
    date: new Date().toLocaleDateString("en-GB"),
    subject: currentSubject,
    score: score,
  };

  try {
    const response = await fetch("https://script.google.com/macros/s/AKfycby-bPqD9KsRryZ2cv_mlTAh7v5qhmdrBJWq8w8Yfg5bqTGtaKeDeLt_oLnWkQ9a2pCF7A/exec", { 
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });
    const result = await response.json();
    if (result.status === "success") alert("✅ Saved to Google Sheet!");
    else alert("⚠️ Error saving data!");
  } catch (err) {
    console.error(err);
    alert("❌ Could not save data!");
  }
});


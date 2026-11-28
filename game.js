// GAME LOGIC
// Loads questions.json, shows one statement at a time, checks the answer,
// keeps score, and hands the final result to ending.js.

const statementEl = document.getElementById('statement');
const progressEl = document.getElementById('progress');
const trueBtn = document.getElementById('true-btn');
const falseBtn = document.getElementById('false-btn');

const dialog = document.getElementById('feedback');
const resultEl = document.getElementById('result');
const explanationEl = document.getElementById('explanation');
const nextBtn = document.getElementById('next-btn');

trueBtn.addEventListener('click', () => answer(true));
falseBtn.addEventListener('click', () => answer(false));
nextBtn.addEventListener('click', nextQuestion);

let questions = [];   // loaded from questions.json
let index = 0;        // which question is on screen
let score = 0;        // number answered correctly

fetch('./questions.json')
    .then((res) => res.json())
    .then((data) => {
        questions = data.Questions;
        showQuestion();
    });

function showQuestion() {
    const q = questions[index];
    statementEl.textContent = q.Statement;
    progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
}

function answer(playerAnswer) {
    const q = questions[index];
    const correct = playerAnswer === q.Answer;
    if (correct) score++;

    resultEl.textContent = correct ? 'Correct!' : 'Not quite.';
    explanationEl.textContent = q.Explanation || '';
    dialog.showModal();
}

function nextQuestion() {
    dialog.close();
    index++;
    if (index < questions.length) {
        showQuestion();
    } else {
        showEndingSummary(score, questions.length);
    }
}

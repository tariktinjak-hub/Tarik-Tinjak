// Smooth navigation: top menu buttons and card buttons scroll to each section.
document.querySelectorAll('[data-target]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.target;
    const target = document.getElementById(id) || document.querySelector(`#${id}`);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Quiz reveal buttons open and close quiz panels.
document.querySelectorAll('.quiz-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const quiz = document.getElementById(toggle.dataset.quiz);
    if (quiz) quiz.classList.toggle('hidden');
  });
});

// Progress tracking keeps count of completed quizzes.
const completed = new Set();
const totalQuizzes = 4;
const progressText = document.getElementById('progress-text');
const progressFill = document.getElementById('progress-fill');
const quizCount = document.getElementById('quiz-count');

function updateProgress() {
  const percent = Math.round((completed.size / totalQuizzes) * 100);
  progressText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  quizCount.textContent = completed.size;
}

// Quiz logic: instant correct/incorrect feedback when answer buttons are clicked.
document.querySelectorAll('.quiz').forEach((quizBox) => {
  const feedback = quizBox.querySelector('.feedback');
  const quizId = quizBox.dataset.quizId;

  quizBox.querySelectorAll('button').forEach((choice) => {
    choice.addEventListener('click', () => {
      const isCorrect = choice.dataset.correct === 'true';
      if (isCorrect) {
        feedback.textContent = 'Correct! Great job.';
        feedback.className = 'feedback good';
        completed.add(quizId);
      } else {
        feedback.textContent = 'Incorrect. Try again!';
        feedback.className = 'feedback bad';
      }
      updateProgress();
    });
  });
});

// Logic gate simulator updates output based on chosen gate and inputs.
const gateSelect = document.getElementById('gate-select');
const inputA = document.getElementById('input-a');
const inputB = document.getElementById('input-b');
const bWrap = document.getElementById('b-wrap');
const simOutput = document.getElementById('sim-output');

gateSelect.addEventListener('change', () => {
  bWrap.style.display = gateSelect.value === 'NOT' ? 'none' : 'inline-flex';
});

document.getElementById('run-sim').addEventListener('click', () => {
  const gate = gateSelect.value;
  const a = Number(inputA.value);
  const b = Number(inputB.value);
  let out = 0;

  if (gate === 'AND') out = a && b ? 1 : 0;
  if (gate === 'OR') out = a || b ? 1 : 0;
  if (gate === 'NOT') out = a ? 0 : 1;

  simOutput.textContent = out;
});

updateProgress();

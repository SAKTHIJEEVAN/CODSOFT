function getQuizzes() {
  return JSON.parse(localStorage.getItem('quizzes') || '[]');
}
function saveQuizzes(qs) {
  localStorage.setItem('quizzes', JSON.stringify(qs));
}
// ---------- Quiz Creation ----------
function initCreateQuiz() {
  addQuestion(); // At least one
  document.getElementById('quiz-form').onsubmit = function(e) {
    e.preventDefault();
    let title = this.title.value.trim();
    let questions = [];
    document.querySelectorAll('.question-block').forEach(div => {
      let qText = div.querySelector('[name="question"]').value.trim();
      let opts = [];
      div.querySelectorAll('[name="option"]').forEach(opt => opts.push(opt.value.trim()));
      let correct = div.querySelector('[name="correct"]').value;
      questions.push({ question: qText, options: opts, correct: +correct });
    });
    let quizzes = getQuizzes();
    quizzes.push({ id: Date.now(), title, questions });
    saveQuizzes(quizzes);
    alert('Quiz saved!');
    window.location.href = 'quizzes.html';
  };
}
// Add question UI
window.addQuestion = function() {
  let i = document.querySelectorAll('.question-block').length;
  let div = document.createElement('div');
  div.className = 'question-block';
  div.innerHTML = `
    <hr>
    <label>Question:</label>
    <input type="text" name="question" required>
    <label>Option 1:</label>
    <input type="text" name="option" required>
    <label>Option 2:</label>
    <input type="text" name="option" required>
    <label>Option 3:</label>
    <input type="text" name="option" required>
    <label>Option 4:</label>
    <input type="text" name="option" required>
    <label>Correct Option (1-4):</label>
    <select name="correct"><option value="0">1</option><option value="1">2</option><option value="2">3</option><option value="3">4</option></select>
  `;
  document.getElementById('questions-container').appendChild(div);
}
// ---------- Quiz Listing ----------
function renderQuizList() {
  let quizzes = getQuizzes();
  let div = document.getElementById('quiz-list');
  if (!quizzes.length) { div.innerHTML = '<em>No quizzes yet.</em>'; return; }
  div.innerHTML = quizzes.map(q => `
    <div class="quiz-card">
      <h3>${q.title}</h3>
      <button onclick="window.location.href='take.html?id=${q.id}'">Take Quiz</button>
    </div>
  `).join('');
}

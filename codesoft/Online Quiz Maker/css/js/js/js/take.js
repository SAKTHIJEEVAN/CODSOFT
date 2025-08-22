// Quiz taking logic
function getQuizById(id) {
  return getQuizzes().find(q => q.id == id);
}

// For take.html
document.addEventListener('DOMContentLoaded', function(){
  if (!location.href.includes('take.html')) return;
  const params = new URLSearchParams(window.location.search);
  const quizId = params.get('id');
  const quiz = getQuizById(quizId);
  let main = document.getElementById('take-quiz-main');
  if (!quiz) { main.innerHTML = '<p>Quiz not found.</p>'; return; }

  let qIndex = 0, score = 0, answers = [];
  function renderQ() {
    let q = quiz.questions[qIndex];
    main.innerHTML = `<h2>${quiz.title}</h2>
      <h3>Q${qIndex+1}: ${q.question}</h3>
      <form id="ansForm">
        ${q.options.map((opt,i)=>`
        <label>
          <input type="radio" name="ans" value="${i}" required> ${opt}
        </label><br>`).join('')}
        <button>Next</button>
      </form>
    `;
    document.getElementById('ansForm').onsubmit = function(e){
      e.preventDefault();
      let ans = +this.ans.value;
      answers.push(ans);
      if (ans === q.correct) score++;
      qIndex++;
      if (qIndex < quiz.questions.length) renderQ();
      else {
        localStorage.setItem('lastQuizResult', JSON.stringify({
          quiz: quiz.title, score,
          total: quiz.questions.length, answers, quizId
        }));
        window.location.href = 'results.html';
      }
    };
  }
  renderQ();
});

// For results.html
function renderResults() {
  let res = JSON.parse(localStorage.getItem('lastQuizResult'));
  if (!res) { document.getElementById('quiz-results-main').innerHTML = '<p>No result found.</p>'; return; }
  let quiz = getQuizById(res.quizId);
  let html = `<h2>Results for ${quiz.title}</h2>
    <h3>Your Score: ${res.score} / ${res.total}</h3><hr>`;
  quiz.questions.forEach((q, i) => {
    html += `<div>
      <strong>Q${i+1}: ${q.question}</strong><br>
      <span>Your answer: ${q.options[res.answers[i]] || '--'}</span><br>
      <span style="color:${res.answers[i] === q.correct ? 'green':'red'}">
        Correct: ${q.options[q.correct]}</span>
      <br><br>
    </div>`;
  });
  document.getElementById('quiz-results-main').innerHTML = html;
}

// auth.js - Simulated auth using localStorage
function logout() {
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

function requireEmployerLogin() {
  let user = JSON.parse(localStorage.getItem('user') || '{}');
  if (!user || user.role !== 'employer') {
    alert('Employer login required');
    window.location.href = 'index.html';
  }
}
function requireCandidateLogin() {
  let user = JSON.parse(localStorage.getItem('user') || '{}');
  if (!user || user.role !== 'candidate') {
    alert('Candidate login required');
    window.location.href = 'index.html';
  }
}
// Demo login, call this to set a user as employer/candidate in localStorage
function demoLogin(role = 'candidate') {
  localStorage.setItem('user', JSON.stringify({
    name: role === 'employer' ? 'Employer, Inc.' : 'Jane Doe',
    email: role === 'employer' ? 'employer@test.com' : 'jane@doe.com',
    role
  }));
}
window.demoLogin = demoLogin; // Expose for manual use in console

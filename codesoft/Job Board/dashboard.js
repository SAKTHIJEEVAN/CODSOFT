// Profile management and applications (stored in localStorage for demo)
function renderCandidateProfile() {
  let user = JSON.parse(localStorage.getItem('user'));
  document.querySelector('[name="name"]').value = user.name || '';
  document.querySelector('[name="email"]').value = user.email || '';
}
function saveProfile() {
  let user = JSON.parse(localStorage.getItem('user'));
  user.name = document.querySelector('[name="name"]').value;
  // Normally, resume file would be handled by backend!
  let resumeFile = document.getElementById('resume-upload').files[0];
  if (resumeFile) {
    user.resume = resumeFile.name; // For demo, only filename
  }
  localStorage.setItem('user', JSON.stringify(user));
  alert('Profile saved!');
}

// Applications listing
function renderMyApplications() {
  let user = JSON.parse(localStorage.getItem('user'));
  let apps = JSON.parse(localStorage.getItem('applications') || '[]').filter(app => app.email === user.email);
  let html = '<tr><th>Job</th><th>Status</th><th>Date</th></tr>';
  html += apps.map(app => `<tr><td>${app.job}</td><td>${app.status}</td><td>${app.date}</td></tr>`).join('');
  document.getElementById('my-applications').innerHTML = html || 'No applications yet.';
}

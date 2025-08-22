document.getElementById('apply-form').onsubmit = function(e) {
  e.preventDefault();
  let form = e.target;
  let name = form.name.value;
  let email = form.email.value;
  const resume = form.resume.files[0] ? form.resume.files.name : "";
  const params = new URLSearchParams(window.location.search);
  const jobId = +params.get('id');
  const job = (JSON.parse(localStorage.getItem('jobs')) || []).find(j => j.id === jobId);

  // Save application to localStorage
  let applications = JSON.parse(localStorage.getItem('applications') || '[]');
  applications.push({
    job: job ? job.title : '',
    name,
    email,
    resume,
    status: 'Submitted',
    date: new Date().toLocaleString()
  });
  localStorage.setItem('applications', JSON.stringify(applications));

  // Notify user
  document.getElementById('apply-success').innerText = "Application submitted! (Demo: No real email sent.)";
  form.reset();

  // (For prod: Send email using backend and mail API here)
};

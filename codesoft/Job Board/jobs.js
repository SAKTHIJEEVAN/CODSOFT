// Helper: Get/set jobs in localStorage
function getJobs() {
  return JSON.parse(localStorage.getItem('jobs') || '[]');
}
function saveJobs(jobs) {
  localStorage.setItem('jobs', JSON.stringify(jobs));
}

// Seed jobs if none exist
if (!localStorage.getItem('jobs')) {
  saveJobs([
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'Acme Corp',
      location: 'Remote',
      type: 'Full-time',
      salary: '$75k–$95k',
      description: 'Develop UI in React, CSS, and HTML.',
      requirements: 'JS, React, CSS',
      featured: true
    },
    {
      id: 2,
      title: 'Backend Developer',
      company: 'Techify',
      location: 'Bangalore',
      type: 'Full-time',
      salary: '$80k–$100k',
      description: 'Develop APIs and database models.',
      requirements: 'Node.js, MongoDB, SQL',
      featured: true
    }
  ]);
}

// Render jobs: parent div, featuredOnly, searchText
function renderJobs(parent, featuredOnly = false, searchText = '') {
  let jobs = getJobs();
  if (featuredOnly) jobs = jobs.filter(j => j.featured);
  if (searchText) jobs = jobs.filter(j => (
    j.title.toLowerCase().includes(searchText.toLowerCase()) ||
    j.company.toLowerCase().includes(searchText.toLowerCase()) ||
    j.location.toLowerCase().includes(searchText.toLowerCase())
  ));
  parent.innerHTML = jobs.map(j => `
    <div class="job-card">
      <h3>${j.title}</h3>
      <p>${j.company} | ${j.location} | ${j.type}</p>
      <a href="job-detail.html?id=${j.id}">Details</a>
    </div>
  `).join('') || '<em>No jobs found.</em>';
}

// Render individual job detail
function renderJobDetail() {
  const params = new URLSearchParams(window.location.search);
  const jobId = +params.get('id');
  const job = getJobs().find(j => j.id === jobId);
  const main = document.getElementById('job-detail');
  if (!job) main.innerHTML = '<p>Job not found.</p>';
  else main.innerHTML = `
    <h2>${job.title}</h2>
    <p><strong>Company:</strong> ${job.company}</p>
    <p><strong>Location:</strong> ${job.location}</p>
    <p><strong>Type:</strong> ${job.type}</p>
    <p><strong>Salary:</strong> ${job.salary}</p>
    <h3>Description:</h3>
    <p>${job.description}</p>
    <h3>Requirements:</h3>
    <ul>${job.requirements.split(',').map(r => `<li>${r.trim()}</li>`).join('')}</ul>
    <a href="apply.html?id=${job.id}"><button>Apply Now</button></a>
  `;
}

// Employer Dashboard - post a job
function postJob(formData) {
  let jobs = getJobs();
  let id = Math.max(0, ...jobs.map(j => j.id)) + 1;
  jobs.push({
    id,
    title: formData.get('title'),
    company: formData.get('company'),
    location: formData.get('location'),
    salary: formData.get('salary'),
    type: formData.get('type'),
    description: formData.get('description'),
    requirements: formData.get('requirements'),
    featured: false
  });
  saveJobs(jobs);
  alert('Job posted!');
  renderEmployerJobs();
}

// List employer's posted jobs (for simplicity, all jobs)
function renderEmployerJobs() {
  let jobs = getJobs();
  document.getElementById('employer-jobs').innerHTML = jobs.map(j => `
    <div class="job-card">
      <h3>${j.title}</h3>
      <p>${j.company} | ${j.location} | ${j.type}</p>
    </div>
  `).join('') || '<em>No jobs yet.</em>';
}

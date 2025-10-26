// Dark/Light mode toggle
const toggleBtn = document.getElementById('theme-toggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
});

// Load theme preference
if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light-mode');
}

// Smooth scroll
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== Skill Modal Logic =====
const skills = {
  python: "Built scalable Django backends, REST APIs, and automation scripts with Python.",
  django: "Developed full-featured Django applications, including models, views, templates, and admin customization.",
  drf: "Created RESTful APIs using Django REST Framework for Blog API and other web projects.",
  restapi: "Designed and implemented RESTful APIs consumed by web and mobile frontends.",
  postgresql: "Used PostgreSQL for complex relational database management and optimized queries.",
  mysql: "Worked with MySQL databases for smaller projects and legacy app support.",
  aws: "Deployed Django apps on AWS EC2.",
  nginx: "Configured Nginx as a reverse proxy and static file server for Django deployments.",
  gunicorn: "Used Gunicorn as the WSGI HTTP server to serve Django applications in production.",
  git: "Managed code versions, branching, and collaborative projects using Git & GitHub.",
  html: "Built responsive templates and integrated frontend with Django templates.",
  css: "Styled web pages and created layouts using CSS, including Flexbox and Grid.",
  js: "Added interactivity and dynamic behavior to web pages with JavaScript.",
  linux: "Daily server management, shell scripting, and deployment tasks on Linux servers.",
  docker: "Containerized Django apps and set up development environments using Docker (currently learning)."
};


const modal = document.getElementById('skill-modal');
const title = document.getElementById('skill-title');
const desc = document.getElementById('skill-desc');
const closeBtn = document.querySelector('.close');

document.querySelectorAll('.skill').forEach(skill => {
  skill.addEventListener('click', () => {
    const key = skill.getAttribute('data-skill');
    title.innerText = key.toUpperCase();
    desc.innerText = skills[key];
    modal.style.display = 'flex';
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', e => {
  if (e.target === modal) modal.style.display = 'none';
});

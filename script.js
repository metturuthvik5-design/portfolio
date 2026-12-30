document.documentElement.classList.remove('no-js');

const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');
const progress = document.getElementById('scrollProgress');
const year = document.getElementById('currentYear');
const dialog = document.getElementById('projectDialog');
const dialogClose = document.getElementById('dialogClose');

if (year) year.textContent = new Date().getFullYear();

function closeNav() {
  if (!primaryNav || !navToggle) return;
  primaryNav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation');
}

navToggle?.addEventListener('click', () => {
  const open = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!open));
  navToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  primaryNav?.classList.toggle('open', !open);
});

primaryNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && primaryNav?.classList.contains('open')) {
    closeNav();
    navToggle?.focus();
  }
});

function updateProgress() {
  if (!progress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => navObserver.observe(section));

const projects = {
  finr1: {
    kicker: 'FINANCIAL AI / PYTHON',
    title: 'Fin-R1 — Local AI Financial Assistant',
    summary: 'A finance-oriented web application exploring local language-model inference and financial analysis workflows.',
    sections: [
      { title: 'OVERVIEW', body: 'Built with Python, Flask, and Ollama to support authenticated financial Q&A using locally hosted models, paired with SQLite persistence for user accounts and conversation history.' },
      { title: 'KEY IMPLEMENTATION DETAILS', list: ['Flask routes for registration, login, logout, and authenticated chat sessions.', 'Local LLM inference through Ollama without external API lock-in.', 'SQLite storage for users and persistent conversation threads.', 'Exploratory financial modelling scripts and notebooks included in the repository.'] },
      { title: 'TECHNOLOGY', tags: ['Python', 'Flask', 'Flask-Login', 'SQLite', 'Ollama', 'Financial Analytics'] }
    ],
    repo: 'https://github.com/metturuthvik5-design/Fin-R1-New'
  },
  placement: {
    kicker: 'MACHINE LEARNING / FULL STACK',
    title: 'Student Placement Prediction System',
    summary: 'A full-stack web application that estimates student placement outcomes from academic, skills, and extracurricular attributes.',
    sections: [
      { title: 'PROBLEM & APPROACH', body: 'Predicts placement outcomes using student attributes including CGPA, internships, projects, certifications, aptitude scores, and extracurricular activities.' },
      { title: 'ARCHITECTURE', list: ['React frontend for entering student profiles and viewing predictions.', 'Node.js and Express service handling authentication with JWT authorization.', 'Flask API serving the Scikit-learn model packaged with Joblib.', 'MongoDB Atlas for persistent application data.'] },
      { title: 'TECHNOLOGY', tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask', 'React', 'Node.js', 'Express', 'JWT', 'MongoDB'] }
    ],
    repo: 'https://github.com/metturuthvik5-design/student-placement-prediction',
    demo: 'https://student-placement-prediction-rose.vercel.app/'
  },
  enterprise: {
    kicker: 'BACKEND ENGINEERING / JAVA',
    title: 'Employee Management System',
    summary: 'A Java and Spring Boot backend application providing RESTful CRUD APIs backed by a relational MySQL database.',
    sections: [
      { title: 'OVERVIEW', body: 'A layered REST API built with Java 17, Spring Boot, Spring Data JPA, and MySQL for managing employee records, complete with interactive Swagger/OpenAPI documentation.' },
      { title: 'KEY FUNCTIONALITY', list: ['Create, read, update, and delete (CRUD) endpoints for employee records.', 'MySQL database integration using Spring Data JPA.', 'Interactive API documentation and testing via Swagger UI / OpenAPI.', 'Clean separation across controller, service, and repository layers.'] },
      { title: 'TECHNOLOGY', tags: ['Java 17', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'REST APIs', 'Swagger / OpenAPI', 'HTML', 'CSS', 'JavaScript'] }
    ],
    repo: 'https://github.com/metturuthvik5-design/Distributed-Student-Enterprise-Management-System'
  }
};

function createSection(section) {
  const wrapper = document.createElement('section');
  wrapper.className = 'dialog-section';
  const heading = document.createElement('h3');
  heading.textContent = section.title;
  wrapper.appendChild(heading);
  if (section.body) {
    const paragraph = document.createElement('p');
    paragraph.textContent = section.body;
    wrapper.appendChild(paragraph);
  }
  if (section.list) {
    const list = document.createElement('ul');
    section.list.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    });
    wrapper.appendChild(list);
  }
  if (section.tags) {
    const tags = document.createElement('div');
    tags.className = 'dialog-tags';
    section.tags.forEach(tag => {
      const pill = document.createElement('span');
      pill.textContent = tag;
      tags.appendChild(pill);
    });
    wrapper.appendChild(tags);
  }
  return wrapper;
}

document.querySelectorAll('.case-study-trigger').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    if (!project || !dialog) return;
    document.getElementById('dialogKicker').textContent = project.kicker;
    document.getElementById('dialogTitle').textContent = project.title;
    document.getElementById('dialogSummary').textContent = project.summary;
    const body = document.getElementById('dialogBody');
    body.replaceChildren(...project.sections.map(createSection));
    const links = document.getElementById('dialogLinks');
    links.replaceChildren();
    const repo = document.createElement('a');
    repo.href = project.repo;
    repo.target = '_blank';
    repo.rel = 'noopener';
    repo.textContent = 'View source on GitHub ↗';
    links.appendChild(repo);
    if (project.demo) {
      const demo = document.createElement('a');
      demo.href = project.demo;
      demo.target = '_blank';
      demo.rel = 'noopener';
      demo.textContent = 'Open live app ↗';
      links.appendChild(demo);
    }
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});

dialogClose?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

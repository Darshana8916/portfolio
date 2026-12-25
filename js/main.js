const $ = s => document.querySelector(s);
// Edit your content here
const projects = [
  {
    title: 'AI Campus Helpdesk Bot', desc: 'An AI chatbot that guides students on navigation, departments, deadlines, events and college services.',
    problem: 'Students get quick answers about classrooms, labs, contacts and fee deadlines in one chat.',
    tech: ['Flowise', 'Groq', 'Prompt Engineering'], code: 'https://github.com/Darshana8916/SVIT-AI-Project',
    screen: '> Where is the IT lab?\n> When is the fee deadline?\n> Who do I contact?\n\nbot: ready to help_'
  },
  {
    title: 'Placement Preparation Platform', desc: 'A responsive React app with company-wise interview questions and technical resources.',
    problem: 'Brings TCS, Infosys, Wipro, Accenture and Capgemini preparation into one place.',
    tech: ['React.js', 'JavaScript', 'HTML', 'CSS'], code: 'https://github.com/Darshana8916/mentor-place-react-project-icp13',
    screen: '<Companies>\n  <TCS />\n  <Infosys />\n  <Wipro />\n  <Accenture />\n  <Capgemini />\n</Companies>'
  },
  {
    title: 'Bank Management System', desc: 'Account creation, login, balance inquiry, deposits and withdrawals.',
    problem: 'Handles everyday banking operations reliably using OOP and exception handling.',
    tech: ['Java', 'HTML', 'CSS', 'MySQL'],
    screen: 'account.create();\naccount.login();\naccount.deposit(amount);\naccount.withdraw(amount);\naccount.getBalance();'
  }
];
const skills = {
  Languages: 'Java, JavaScript, Python, SQL', Frontend: 'HTML5, CSS3, React.js',
  Backend: 'Node.js, Express.js, JDBC, Servlets, JSP', Database: 'MySQL',
  Tools: 'Git, GitHub, VS Code, Postman, Netlify', 'AI and concepts': 'Flowise, Groq, Prompt Engineering, OOP, DBMS, REST APIs',
  'Soft skills': 'Communication, Teamwork, Leadership, Analytical Thinking, Time Management'
};
const cert = 'https://github.com/Darshana8916/Certificates/blob/main/';
const certs = [
  ['Full Stack Java Internship, R3 Systems', 'Full_stack_java.jpeg'], ['Agentic AI Value Added Course, SVIT', 'AI-Agent.jpeg'],
  ['Exploratory Data Analysis, Infosys Springboard', 'Data_Analysis.png'], ['Smart India Hackathon 2025 (Internal)', 'SIH-Hackathon.png'],
  ['Oracle Agentic AI Foundations Associate', 'AgenticAI.png'], ['JavaScript, Infosys Springboard', 'JavaScript.png']
];
const esc = s => s.replace(/</g, '&lt;');
const tags = a => a.map(t => `<span>${t}</span>`).join('');
$('#projects').innerHTML = projects.map((p, i) => `
  <article class="project">
    <div><span class="mono">PROJECT 0${i + 1}</span><h4>${p.title}</h4><p>${p.desc}</p>
      <small>// PROBLEM SOLVED:</small><p>${p.problem}</p><div class="tags">${tags(p.tech)}</div>
      ${p.code ? `<nav><a class="btn solid" href="${p.code}" target="_blank">View on GitHub</a></nav>` : ''}</div>
    <div class="window"><header>● ● ●&nbsp; ${p.title}</header><pre>${esc(p.screen)}</pre></div>
  </article>`).join('');
$('#skills').innerHTML = Object.entries(skills).map(([k, v]) =>
  `<article class="card"><h4>${k}</h4><div class="tags">${tags(v.split(', '))}</div></article>`).join('');
$('#certs').innerHTML = certs.map(([n, f]) => `<a href="${cert + f}" target="_blank">${n}</a>`).join('');
// Intro: type the name, then fade out
let n = 0;
const name = 'DARSHANA';
const timer = setInterval(() => {
  $('#typed').textContent = name.slice(0, ++n);
  if (n === name.length) { clearInterval(timer); setTimeout(() => $('#loader').classList.add('done'), 1500); }
}, 140);
// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('show')));
document.querySelectorAll('.card,.project,.head').forEach(el => { el.classList.add('reveal'); io.observe(el); });
// Background colour changes as you scroll
const colors = ['#087f9c', '#2312c9', '#a81870', '#047d8c', '#14104f'];
addEventListener('scroll', () => {
  const r = scrollY / (document.body.scrollHeight - innerHeight || 1);
  $('.bg').style.setProperty('--c', colors[Math.min(colors.length - 1, Math.floor(r * colors.length))]);
});
// Floating particles
const c = $('#dots'), x = c.getContext('2d');
const resize = () => { c.width = innerWidth; c.height = innerHeight; };
resize(); addEventListener('resize', resize);
const pts = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random() * 2 }));
(function draw() {
  x.clearRect(0, 0, c.width, c.height); x.fillStyle = '#ffffffaa';
  pts.forEach(p => { p.y = (p.y - 0.0004 + 1) % 1; x.fillRect(p.x * c.width, p.y * c.height, p.s, p.s); });
  requestAnimationFrame(draw);
})();

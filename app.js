const projects = [
  {name:'API Guardian',status:'Built',desc:'Detect breaking changes between OpenAPI specifications and generate migration guidance.',stack:'Python,FastAPI,PostgreSQL,SQLAlchemy,Celery,Redis,Next.js,Docker',flow:['OpenAPI','Diff engine','AI report'],repo:'api-guardian',problem:'API changes can silently break dependent clients.',solution:'Compare specification versions, classify breaking changes and assign risk levels. JWT/OAuth and user-specific data isolation protect project data.',architecture:'Next.js dashboard → FastAPI → PostgreSQL. Celery and Redis handle asynchronous Gemini explanations.',tradeoff:'Background processing separates AI generation from the request-response cycle.'},
  {name:'NeighborHub',status:'In progress',desc:'A location-aware community platform for nearby events, posts and local services.',stack:'Next.js,React,FastAPI,PostgreSQL,PostGIS,Redis,Docker',flow:['Community','API','PostGIS'],repo:'NeighbourHub',problem:'Local information is fragmented across different channels.',solution:'Design a unified location-aware feed for posts, events, providers and community reports.',architecture:'Next.js interface → FastAPI → PostgreSQL/PostGIS; Redis is part of the planned stack.',tradeoff:'Spatial database queries support proximity-based discovery. Implementation is ongoing.'},
  {name:'RAG PDF Q&A',status:'Built',desc:'Ask natural-language questions about uploaded PDF documents using semantic retrieval.',stack:'Python,LangChain,Hugging Face,ChromaDB,Streamlit',flow:['PDF','Retrieval','LLM'],repo:'streamlit-PDF-question-answering',problem:'Finding relevant information in long documents takes time.',solution:'Process PDFs, split text into chunks, create embeddings and retrieve relevant passages for an LLM.',architecture:'PDF → text chunks → Hugging Face embeddings → ChromaDB → LangChain → response.',tradeoff:'Retrieval provides document context but does not guarantee factual answers.'}
];

const skills = {
  'Languages':'Python,JavaScript,TypeScript,SQL,C/C++',
  'Backend':'FastAPI,REST APIs,Node.js,Express.js,JWT/OAuth',
  'Frontend':'React,Next.js,HTML,CSS',
  'Data & storage':'PostgreSQL,MySQL,Redis,SQLAlchemy',
  'AI & LLMs':'RAG,LangChain,Hugging Face,LLM API integration',
  'Cloud & tooling':'AWS (knowledge),Azure (knowledge),Docker,Docker Compose,Git,GitHub,Postman',
  'Fundamentals':'DSA,OOP,DBMS,Authentication,Debugging'
};

const $ = selector => document.querySelector(selector);

function chips(stack) {
  return '<div class="chips">' + stack.split(',').map(item => '<span>' + item + '</span>').join('') + '</div>';
}

function diagram(project) {
  return '<div class="diagram diagram-' + project.repo.toLowerCase() + '" role="group" aria-label="Architecture overview">' +
    '<span class="diagram-label">Architecture overview</span>' +
    '<div class="diagram-flow">' + project.flow.map(step => '<b>' + step + '</b>').join(' <span class="connector" aria-hidden="true"></span> ') +
    '</div></div>';
}

function codeLink(project) {
  return 'https://github.com/manish-git-rgb/' + project.repo;
}

function renderProjects() {
  $('#projectgrid').innerHTML = projects.map((project, index) => [
    '<article class="project' + (index === 0 ? ' featured' : '') + '">',
    '<div class="project-copy">',
    '<p class="status">' + project.status + '</p>',
    '<h3>' + project.name + '</h3>',
    '<p>' + project.desc + '</p>',
    chips(project.stack),
    '<div class="actions">',
    '<button class="button" data-project="' + index + '" aria-haspopup="dialog" aria-label="' + project.name + ' case study">Case study ↗</button>',
    '<a class="outline" href="' + codeLink(project) + '" aria-label="' + project.name + ' source code">Code ↗</a>',
    '</div></div>',
    diagram(project),
    '</article>'
  ].join('')).join('');

}

renderProjects();

$('#skillgrid').innerHTML = Object.entries(skills).map(([name, stack]) =>
  '<article><h3>' + name + '</h3>' + chips(stack) + '</article>'
).join('');

$('#projectgrid').addEventListener('click', event => {
  const trigger = event.target.closest('button[data-project]');
  if (!trigger) return;

  const project = projects[Number(trigger.dataset.project)];
  const sections = [
    ['Problem', project.problem],
    ['Solution', project.solution],
    ['Architecture', project.architecture],
    ['Engineering rationale', project.tradeoff]
  ];

  $('#detailbody').innerHTML = [
    '<p class="status">' + project.status + '</p>',
    '<h2 id="project-title">' + project.name + '</h2>',
    diagram(project),
    ...sections.map(([name, detail]) => '<h3>' + name + '</h3><p>' + detail + '</p>'),
    chips(project.stack),
    '<a class="button" href="' + codeLink(project) + '">View source ↗</a>'
  ].join('');
  $('#detail').scrollTop = 0;
  $('#detail').showModal();
});

document.querySelectorAll('dialog .close').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  $('#theme').textContent = dark ? '☀' : '☾';
  $('#theme').setAttribute('aria-pressed', String(dark));
}

let savedTheme;
try {
  savedTheme = localStorage.getItem('theme');
} catch {}
applyTheme(savedTheme === 'dark');

$('#theme').addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  applyTheme(dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {}
});

const destinations = {
  Home: '#home',
  'Selected work': '#projects',
  'About me': '#about',
  'Technical toolkit': '#skills',
  'Education & credentials': '#education',
  'Get in touch': '#contact',
  'Download resume': 'resume.pdf'
};

function renderCommands(query = '') {
  const normalized = query.trim().toLowerCase();
  const links = Object.entries(destinations).filter(([label, href]) =>
    label.toLowerCase().includes(normalized) || href.includes(normalized)
  );
  $('#commands').replaceChildren(...links.map(([label, href]) => {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label + (href === 'resume.pdf' ? ' ↓' : ' ↗');
    if (href === 'resume.pdf') link.download = '';
    return link;
  }));
  if (!links.length) {
    const message = document.createElement('p');
    message.textContent = 'No matching destinations.';
    message.setAttribute('role', 'status');
    $('#commands').append(message);
  }
}

function openPalette() {
  $('#search').value = '';
  renderCommands();
  $('#palette').showModal();
}

$('#command').addEventListener('click', openPalette);
document.addEventListener('keydown', event => {
  if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k' || $('#detail').open) return;
  event.preventDefault();
  if ($('#palette').open) $('#palette').close();
  else openPalette();
});

$('#search').addEventListener('input', event => renderCommands(event.target.value));
$('#commands').addEventListener('click', event => {
  if (event.target.closest('a')) $('#palette').close();
});

const replies = {
  help: 'Commands: about, skills, projects, contact, clear',
  about: 'Final-year B.Tech ECE student | Pune | 2027',
  skills: 'Python · FastAPI · React · PostgreSQL · RAG',
  projects: projects.map(project => project.name).join('\n'),
  contact: 'manish9931158475@gmail.com'
};

$('#terminalform').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('#cmd');
  const command = input.value.trim().toLowerCase();
  if (!command) return;

  const output = $('#output');
  if (command === 'clear') {
    output.replaceChildren();
  } else {
    const reply = Object.hasOwn(replies, command) ? replies[command] : 'Unknown command. Type help.';
    const entry = document.createElement('div');
    entry.textContent = '❯ ' + command + '\n' + reply;
    output.append(entry);
    output.scrollTop = output.scrollHeight;
  }
  input.value = '';
});

$('#contactform').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent('Portfolio inquiry from ' + data.get('name'));
  const body = encodeURIComponent(data.get('message') + '\n\nReply to: ' + data.get('email'));
  location.href = 'mailto:manish9931158475@gmail.com?subject=' + subject + '&body=' + body;
});

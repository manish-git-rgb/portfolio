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

// Visual effects share one on-demand frame for pointer and scroll input.
function setupVisualEffects() {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const limitedHardware = navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2;
  document.body.classList.toggle('lite-effects', limitedHardware);

  const header = $('header');
  const hero = $('.hero');
  const surface = $('.ripple-surface');
  const previewButton = $('#motion-preview');
  const headings = [...document.querySelectorAll('[data-follow-text]')];
  const root = document.documentElement;
  const nativeScroll = CSS.supports('animation-timeline', 'scroll(root block)');
  const settings = {
    letterRadius: 115,
    letterTravel: 3.5,
    letterTilt: 4,
    rippleLimit: 5,
    rippleInterval: 125,
    rippleSpacing: 24,
    rippleDuration: 1050,
    rippleOpacity: .19,
    clickOpacity: .32
  };
  const ripples = new Set();
  const headingLetters = new Map();
  let frame = 0;
  let scrollDirty = true;
  let measureDirty = true;
  let scrollRange = 0;
  let heroVisible = false;
  let heroBounds;
  let pointer;
  let activeHeading;
  let letterCenters;
  let lastRipple;
  const previewRequested = new URLSearchParams(location.search).get('motion') === 'on';
  let previewMotion = previewRequested;
  try {
    if (previewRequested) sessionStorage.setItem('portfolio-motion-preview', 'on');
    else previewMotion = sessionStorage.getItem('portfolio-motion-preview') === 'on';
  } catch {}

  const motionEnabled = () => finePointer.matches && !limitedHardware && (!reducedMotion.matches || previewMotion);
  const schedule = () => {
    if (!frame && !document.hidden) frame = requestAnimationFrame(update);
  };

  function setHeadingMotion(enabled) {
    headings.forEach(heading => {
      if (enabled && !headingLetters.has(heading)) {
        const text = heading.textContent;
        const accent = heading.lastElementChild?.textContent;
        const original = [...heading.childNodes];
        const letters = [];
        const words = text.split(/(\s+)/).map((word, index, parts) => {
          if (/^\s+$/.test(word)) return document.createTextNode(word);
          const group = document.createElement('span');
          group.className = 'follow-word';
          group.setAttribute('aria-hidden', 'true');
          [...word].forEach((character, characterIndex) => {
            const letter = document.createElement('span');
            letter.className = 'follow-letter';
            if (accent === character && index === parts.length - 1 && characterIndex === word.length - 1) {
              letter.classList.add('follow-accent');
            }
            letter.textContent = character;
            letters.push(letter);
            group.append(letter);
          });
          return group;
        });
        heading.setAttribute('aria-label', text);
        heading.replaceChildren(...words);
        headingLetters.set(heading, { original, letters });
      } else if (!enabled && headingLetters.has(heading)) {
        heading.replaceChildren(...headingLetters.get(heading).original);
        heading.removeAttribute('aria-label');
        headingLetters.delete(heading);
      }
    });
  }

  function resetHeading() {
    activeHeading?.classList.remove('follow-active');
    activeHeading = null;
    letterCenters = null;
  }

  function addRipple(x, y, strong) {
    if (ripples.size >= settings.rippleLimit) {
      if (!strong) return;
      const oldest = ripples.values().next().value;
      oldest.effect.target.remove();
      ripples.delete(oldest);
      oldest.cancel();
    }
    const ring = document.createElement('span');
    ring.className = 'pond-ripple';
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    surface.append(ring);
    const animation = ring.animate([
      { transform: 'scale(.12)', opacity: 0 },
      { offset: .14, opacity: strong ? settings.clickOpacity : settings.rippleOpacity },
      { transform: strong ? 'scale(2.35)' : 'scale(1.75)', opacity: 0 }
    ], { duration: settings.rippleDuration, easing: 'ease-out' });
    ripples.add(animation);
    const remove = () => {
      ripples.delete(animation);
      ring.remove();
    };
    animation.onfinish = remove;
    animation.oncancel = remove;
  }

  function clearRipples() {
    ripples.forEach(animation => animation.cancel());
    ripples.clear();
    surface.replaceChildren();
    lastRipple = null;
  }

  function update(time) {
    frame = 0;
    const enabled = motionEnabled();
    if (measureDirty) {
      if (enabled && !nativeScroll) scrollRange = Math.max(1, root.scrollHeight - innerHeight);
      heroBounds = null;
      letterCenters = null;
      measureDirty = false;
    }

    let heading;
    let centers;
    let ripple;
    if (enabled && pointer) {
      const hit = document.elementFromPoint(pointer.x, pointer.y);
      heading = hit?.closest('[data-follow-text]');
      if (heading) {
        centers = heading === activeHeading && letterCenters;
        if (!centers) {
          const bounds = heading.getBoundingClientRect();
          centers = headingLetters.get(heading).letters.map(letter => ({
            letter,
            x: bounds.left + letter.offsetLeft + letter.offsetWidth / 2,
            y: bounds.top + letter.offsetTop + letter.offsetHeight / 2
          }));
        }
      }
      if (heroVisible && surface.animate && hero.contains(hit)) {
        heroBounds ??= surface.getBoundingClientRect();
        const x = pointer.x - heroBounds.left;
        const y = pointer.y - heroBounds.top;
        const moved = !lastRipple || Math.hypot(x - lastRipple.x, y - lastRipple.y) >= settings.rippleSpacing;
        if (pointer.strong || (moved && (!lastRipple || time - lastRipple.time >= settings.rippleInterval))) {
          ripple = { x, y, time };
        }
      }
    }

    if (scrollDirty) {
      header.classList.toggle('is-scrolled', scrollY > 8);
      if (enabled && !nativeScroll) {
        const progress = Math.min(1, Math.max(0, scrollY / scrollRange));
        const warmth = Math.min(progress / .52, (1 - progress) / .48);
        document.body.style.setProperty('--sunset-opacity', .72 * warmth);
        document.body.style.setProperty('--dusk-opacity', .15 + .57 * Math.max(0, (progress - .38) / .62));
      }
      scrollDirty = false;
    }

    if (heading !== activeHeading) resetHeading();
    if (heading) {
      letterCenters = centers;
      activeHeading = heading;
      heading.classList.add('follow-active');
      centers.forEach(({ letter, x, y }) => {
        const dx = (pointer.x - x) / settings.letterRadius;
        const dy = (pointer.y - y) / settings.letterRadius;
        const proximity = Math.max(0, 1 - Math.hypot(dx, dy)) ** 2;
        if (!proximity && !letter.style.getPropertyValue('--letter-x')) return;
        letter.style.setProperty('--letter-x', (settings.letterTravel * dx * proximity * 6).toFixed(2) + 'px');
        letter.style.setProperty('--letter-y', (settings.letterTravel * dy * proximity * 6).toFixed(2) + 'px');
        letter.style.setProperty('--letter-tilt', (settings.letterTilt * dx * proximity * 6).toFixed(2) + 'deg');
      });
    }
    if (ripple) {
      addRipple(ripple.x, ripple.y, pointer.strong);
      lastRipple = ripple;
    }
    pointer = null;
  }

  function refreshMotion() {
    const canPreview = finePointer.matches && !limitedHardware && reducedMotion.matches;
    previewButton.hidden = !canPreview;
    previewButton.setAttribute('aria-pressed', String(canPreview && previewMotion));
    previewButton.textContent = canPreview && previewMotion ? 'Motion on · Disable' : 'Motion off · Enable';
    document.body.classList.toggle('motion-preview', canPreview && previewMotion);
    document.body.classList.toggle('motion-enabled', motionEnabled());
    setHeadingMotion(motionEnabled());
    resetHeading();
    clearRipples();
    pointer = null;
    document.body.style.removeProperty('--sunset-opacity');
    document.body.style.removeProperty('--dusk-opacity');
    invalidateLayout();
  }

  function invalidateLayout() {
    measureDirty = true;
    scrollDirty = true;
    schedule();
  }

  window.addEventListener('scroll', () => {
    heroBounds = null;
    letterCenters = null;
    scrollDirty = true;
    resetHeading();
    schedule();
  }, { passive: true });
  window.addEventListener('resize', invalidateLayout, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(invalidateLayout).observe(document.body);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.target === hero) {
          heroVisible = entry.isIntersecting;
          if (!heroVisible) clearRipples();
        } else if (!entry.isIntersecting && entry.target === activeHeading) {
          resetHeading();
        }
      });
    });
    [hero, ...headings].forEach(element => observer.observe(element));
  }

  document.addEventListener('pointermove', event => {
    if (!motionEnabled() || event.pointerType !== 'mouse' || event.buttons) return;
    pointer = { x: event.clientX, y: event.clientY, strong: pointer?.strong ?? false };
    schedule();
  }, { passive: true });
  hero.addEventListener('click', event => {
    if (!motionEnabled() || event.pointerType !== 'mouse' || event.target !== hero) return;
    pointer = { x: event.clientX, y: event.clientY, strong: true };
    schedule();
  });
  document.documentElement.addEventListener('pointerleave', () => {
    pointer = null;
    resetHeading();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
      resetHeading();
      clearRipples();
    } else {
      invalidateLayout();
    }
  });
  previewButton.addEventListener('click', () => {
    previewMotion = !previewMotion;
    if (!previewMotion && previewRequested) {
      const url = new URL(location.href);
      url.searchParams.delete('motion');
      history.replaceState(history.state, '', url);
    }
    try {
      sessionStorage.setItem('portfolio-motion-preview', previewMotion ? 'on' : 'off');
    } catch {}
    refreshMotion();
  });
  finePointer.addEventListener('change', refreshMotion);
  reducedMotion.addEventListener('change', refreshMotion);
  refreshMotion();
}

setupVisualEffects();

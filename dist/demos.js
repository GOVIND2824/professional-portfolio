'use strict';

const demos = [
  {
    "id": "cuesg",
    "title": "CUESG",
    "subtitle": "Emissions reporting",
    "repo": "cuesg",
    "link": "/projects/cuesg",
    "seconds": 20,
    "lead": "Follow a flagged energy reading from a building dashboard to a downloadable report.",
    "note": "The dashboard uses synthetic readings from eight buildings over two years.",
    "steps": [
      "Load the sample portfolio and compare emissions across the three scopes.",
      "Open the anomaly console to review the readings the model flagged.",
      "Prepare a report and choose a PDF or Markdown download."
    ]
  },
  {
    "id": "questions",
    "title": "Stack Overflow clone",
    "subtitle": "Search and answers",
    "repo": "Stackoverflow",
    "link": "/projects/community-qa",
    "seconds": 15,
    "lead": "Find a React question by its JavaScript tag, then open the answer.",
    "note": "The React interface runs against four fictional questions.",
    "steps": [
      "Search for JavaScript in the sample community.",
      "The list narrows to one question with that tag. The search term stays in the URL, so the results are shareable.",
      "Open the thread to read the answer about URLSearchParams."
    ]
  },
  {
    "id": "qualiflow",
    "title": "QualiFlow AI",
    "subtitle": "Complaint review",
    "repo": "QualiFlow-AI",
    "link": "/projects/qualiflow-ai",
    "seconds": 18,
    "lead": "Turn a packaging complaint into a record a reviewer can check and update.",
    "note": "This local demonstration uses the built-in extraction rules and a fictional complaint.",
    "steps": [
      "Paste a complaint about twelve boxes with damaged packaging.",
      "Compare the proposed product and batch number with the original text.",
      "Add a note to inspect the seals, save the record and examine its timeline and audit log."
    ]
  },
  {
    "id": "santoryu",
    "title": "Santoryu",
    "subtitle": "Portfolio navigation",
    "repo": "santoryu-portfolio",
    "link": "/projects/santoryu",
    "seconds": 17,
    "lead": "Use Ask Govind to find both internships and follow up on the AI project.",
    "note": "This tour uses a reduced-motion view and text answers.",
    "steps": [
      "Open Ask Govind from the projects chapter.",
      "Choose Internships to see a summary of my web development and AI roles.",
      "Choose Second internship to see my work on CUESG at Green Computing Foundation."
    ]
  },
  {
    "id": "matcher",
    "title": "Resume matcher",
    "subtitle": "Evidence review",
    "repo": "ai-resume-screener",
    "link": "/projects/resume-screener",
    "seconds": 17,
    "lead": "Check a sample job match against the evidence in a resume.",
    "note": "The PDFs are fictional. The scores and feedback come from a local example response.",
    "steps": [
      "Load the analyst job description and sample resume.",
      "The example shows experience with SQL and Excel. It leaves Power BI unverified.",
      "Ask about dashboard experience. A score alone cannot establish someone’s qualifications."
    ]
  },
  {
    "id": "portfolio",
    "title": "Professional portfolio",
    "subtitle": "Wireless networks",
    "repo": "professional-portfolio",
    "link": "/projects/wireless-networks",
    "seconds": 18,
    "lead": "Increase traffic on a shared channel, then compare how two strategies distribute bandwidth.",
    "note": "The interactive illustration and the measured simulation results are shown separately.",
    "steps": [
      "Add sensors to make the relay’s queue fill up.",
      "Switch from competing for the channel to taking turns.",
      "The research chart shows that Jain’s fairness index increased from 0.61 to 0.79 in the simulations."
    ]
  }
];

const find = selector => document.querySelector(selector);
const player = find('.walkthrough-player video');
const start = find('#start-film');
const playlist = [...document.querySelectorAll('[data-film]')];

function selectVideo(returnToPlayer = false) {
  const film = demos.find(item => item.id === location.hash.slice(1)) || demos[0];
  player.pause();
  player.poster = '/films/' + film.id + '.jpg';
  player.src = '/films/' + film.id + '.mp4';
  player.load();
  start.hidden = false;
  start.setAttribute('aria-label', 'Play ' + film.title);
  find('#film-title').textContent = film.title;
  document.title = film.title + ' walkthrough | Govind Aggarwal';
  find('#summary').textContent = film.lead;
  find('#study').href = film.link;
  find('#source').href = 'https://github.com/GOVIND2824/' + film.repo;
  find('#file').href = player.src;
  find('#note').textContent = film.note;
  find('#transcript').open = false;
  find('#transcript ol').replaceChildren(...film.steps.map(step => {
    const item = document.createElement('li');
    item.textContent = step;
    return item;
  }));
  for (const link of playlist) {
    if (link.dataset.film === film.id) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  if (returnToPlayer) {
    start.focus({preventScroll:true});
    const rect = player.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > innerHeight) player.scrollIntoView({block:'start'});
  }
}
start.addEventListener('click', async () => {
  try {
    await player.play();
    player.focus({preventScroll:true});
  } catch {
    start.hidden = true;
  }
});
player.addEventListener('play', () => { start.hidden = true; });
player.addEventListener('ended', () => { start.hidden = false; });
player.addEventListener('error', () => { start.hidden = true; });
for (const link of playlist) link.addEventListener('click', event => {
  if (link.hash !== location.hash || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  player.scrollIntoView({block:'start'});
  (start.hidden ? player : start).focus({preventScroll:true});
});
window.addEventListener('hashchange', () => selectVideo(true));
selectVideo();

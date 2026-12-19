import { starField, observatory } from './sky.js';

import { setupCourses } from './course-browser.js';
import { setupToolkit } from './toolkit.js';
import { projects } from './content.js';
import { illustrate } from './diagrams.js';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.stars').forEach(starField);
setupCourses();
observatory(motion);

const mast = document.querySelector('.mast');
const menu = mast.querySelector('.menu');
const links = [...mast.querySelectorAll('a:not(.brand)')];
const sections = links.map((a) => document.querySelector(a.hash));
function toggleMenu(open) {
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  menu.setAttribute('aria-expanded', open);
  mast.classList.toggle('open', open);
  if (open) links[0].focus({ preventScroll: true });
}
menu.onclick = () => toggleMenu(!mast.classList.contains('open'));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && mast.classList.contains('open')) toggleMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mast.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
mast.addEventListener('focusout', (e) => {
  if (!mast.contains(e.relatedTarget) && e.relatedTarget) toggleMenu(false);
});
matchMedia('(max-width: 860px)').addEventListener('change', () => toggleMenu(false));
let current = -1;
function navigate() {
  mast.classList.toggle('scrolled', scrollY > 22);
  let active = sections.findLastIndex((el) => el.getBoundingClientRect().top <= innerHeight * 0.3);
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 3) active = sections.length - 1;
  if (current !== active) {
    links.forEach((link, i) =>
      i === active
        ? link.setAttribute('aria-current', 'location')
        : link.removeAttribute('aria-current'),
    );
    current = active;
  }
}
addEventListener('scroll', navigate, { passive: true });
addEventListener('resize', navigate);
addEventListener('load', navigate);

for (const group of document.querySelectorAll('.switcher')) {
  const buttons = [...group.querySelectorAll('button')];
  buttons.forEach(
    (btn) =>
      (btn.onclick = () => {
        buttons.forEach((other) => {
          other.setAttribute('aria-pressed', other === btn);
          document.getElementById(other.getAttribute('aria-controls')).hidden = other !== btn;
        });
      }),
  );
}

function openProject(project) {
  const dialog = document.querySelector('#case-study');
  dialog.querySelector('.index').textContent = project.field;
  dialog.querySelector('h3').textContent = project.title;
  const source = dialog.querySelector('a');
  source.hidden = !project.repo;
  if (project.repo) source.href = 'https://github.com/mammadmammadov/' + project.repo;
  else source.removeAttribute('href');
  dialog.querySelector('dl').innerHTML = [
    ['Question', project.question],
    ['Approach', project.method],
    ['Result', project.result],
    ['Tools & methods', project.tools],
  ]
    .map(([label, value]) => `<dt class="kicker">${label}</dt><dd>${value}</dd>`)
    .join('');
  dialog.showModal();
  dialog.scrollTop = 0;
}

function setupProjects() {
  const dialog = document.querySelector('#case-study');
  const list = document.querySelector('#project-list');
  const observer = new IntersectionObserver(
    (items) => {
      for (const item of items) {
        if (!item.isIntersecting) continue;
        illustrate(item.target, item.target.dataset.art);
        observer.unobserve(item.target);
      }
    },
    { rootMargin: '400px' },
  );
  for (const project of projects) {
    const button = document.createElement('button');
    button.className = 'project';
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = `<span class="drawing"><canvas data-art="${project.art}" aria-hidden="true"></canvas></span>
      <span class="kicker">${project.field}</span><strong>${project.title}</strong>
      <span class="question">${project.question}</span><span class="round" aria-hidden="true"><span class="cross"></span></span>`;
    button.onclick = () => openProject(project);
    list.append(button);
    observer.observe(button.querySelector('canvas'));
  }
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
}

let copyTimer;
document.querySelector('#copy-email').onclick = async () => {
  const mail = document.querySelector('#email');
  const status = document.querySelector('.copy-status');
  try {
    await navigator.clipboard.writeText(mail.textContent.trim());
    status.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(mail);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    status.textContent = 'Email selected — use your device’s copy command';
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    status.textContent = '';
  }, 3500);
};
document.querySelector('#year').textContent = new Date().getFullYear();

setupProjects();
setupToolkit(openProject, motion);

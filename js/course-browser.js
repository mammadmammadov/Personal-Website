import { coursework, subjects, academicYear, filterCourses } from './courses.js';

const make = (tag, text) => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  return element;
};

// Each tick is one entry. The colours correspond to the subject controls.
function courseStrip(rows) {
  const strip = make('span');
  strip.className = 'course-strip';
  strip.setAttribute('aria-hidden', 'true');
  for (const [key, subject] of Object.entries(subjects)) {
    const count = rows.filter(([id]) => id === key).length;
    if (!count) continue;
    const group = make('span');
    group.style.setProperty('--subject', subject.colour);
    group.style.setProperty('--count', count);
    for (let i = 0; i < count; i++) group.append(make('i'));
    strip.append(group);
  }
  return strip;
}

export function setupCourses() {
  const byId = (id) => document.getElementById(id);
  const dialog = byId('courses');
  const query = byId('course-query');
  const year = byId('course-year');
  const filters = byId('course-filters');
  const list = byId('course-list');
  const reset = byId('course-reset');
  const results = dialog.querySelector('.course-scroll');
  const empty = dialog.querySelector('.no-courses');
  let rows = [];
  let subject = '';

  function render() {
    const visible = filterCourses(rows, { subject, year: year.value, query: query.value });
    for (const button of filters.children) button.setAttribute('aria-pressed', button.value === subject);
    reset.hidden = !(subject || year.value || query.value);
    empty.hidden = visible.length > 0;
    byId('course-count').textContent = visible.length + ' of ' + rows.length + ' courses';
    list.replaceChildren(
      ...visible.map(([id, name, term]) => {
        const li = make('li');
        li.style.setProperty('--subject', subjects[id].colour);
        const title = make('span', name);
        const category = make('span', subjects[id].name);
        category.className = 'course-category';
        title.append(category);
        li.append(title);
        if (term) li.append(make('small', term));
        return li;
      }),
    );
    results.scrollTop = 0;
  }

  function clear() {
    subject = '';
    query.value = '';
    year.value = '';
    render();
  }

  function open(school) {
    rows = coursework[school.id];
    byId('course-school').textContent = school.querySelector('.school').textContent;
    byId('course-period').textContent =
      'Coursework · ' + school.querySelector('.study-period').textContent;
    const years = new Set(rows.map(([, , term]) => academicYear(term)).filter(Boolean));
    year.hidden = years.size < 2;
    year.replaceChildren(new Option('All years', ''));
    for (const period of years) year.add(new Option(period, period));
    filters.replaceChildren();
    const subjectIds = Object.keys(subjects).filter((key) => rows.some(([id]) => key === id));
    for (const key of ['', ...subjectIds]) {
      const button = make('button', subjects[key]?.name || 'All');
      button.value = key;
      if (key) button.style.setProperty('--subject', subjects[key].colour);
      button.setAttribute('aria-controls', 'course-list');
      button.onclick = () => {
        subject = key;
        render();
      };
      filters.append(button);
    }
    dialog.classList.toggle('short-list', rows.length <= 5);
    clear();
    dialog.showModal();
    dialog.scrollTop = 0;
    // A hidden dialog retains the previous university's list position.
    results.scrollTop = 0;
  }

  for (const school of document.querySelectorAll('#education > article')) {
    const rows = coursework[school.id];
    const button = make('button');
    button.className = 'browse-courses';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'courses');
    const label = 'Browse ' + rows.length + ' courses';
    button.setAttribute('aria-label', label + ' at ' + school.querySelector('.school').textContent);
    button.append(make('span', label), courseStrip(rows));
    button.insertAdjacentHTML(
      'beforeend',
      '<svg class="icon" aria-hidden="true"><use href="#arrow"/></svg>',
    );
    button.onclick = () => open(school);
    school.append(button);
  }
  query.oninput = year.onchange = render;
  reset.onclick = () => {
    clear();
    query.focus();
  };
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = (event) => {
    if (event.target === dialog) dialog.close();
  };
}

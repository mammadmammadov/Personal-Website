import { families, projects } from './content.js';
import { illustrate } from './diagrams.js';

const icons = {
  code: 'M7 6 1 12l6 6m10-12 6 6-6 6M14 3l-4 18',
  robot: 'M12 3v4M9 3h6M2 11v5m20-5v5M5 7h14v13H5zM9 11v2m6-2v2M10 17h4',
  model: 'M3 4h18v13H9l-6 5zM7 9h10M7 13h6',
  chart: 'M3 3v18h18M8 17v-5m5 5V6m5 11V9',
  web: 'M2 4h20v16H2zM2 9h20M6 6.5h.2m3.5 0h.2M9 9v11',
  system: 'M3 3h18v7H3zM3 14h18v7H3zM7 6.5h1m-1 11h1m5-11h4m-4 11h4',
  documents: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4',
};

const normalise = (value) =>
  value
    .toLowerCase()
    .replace(/[-&()]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Keep the area indices stable so the search field, diagram and phone picker
// all describe exactly the same set of matches.
export function searchTools(query) {
  const terms = normalise(query).split(' ');
  return families.map((area) => {
    const category = normalise(area.name + ' ' + (area.keywords || ''));
    return area.tools.filter((tool) => {
      const text = category + ' ' + normalise(tool.name + ' ' + (tool.keywords || ''));
      return terms.every((term) => text.includes(term));
    });
  });
}

export function setupToolkit(openProject, motion) {
  const get = (id) => document.getElementById(id);
  const browser = get('skill-browser');
  const groups = get('families');
  const picker = get('area-picker');
  const options = get('skill-options');
  const profile = get('skill-profile');
  const work = get('skill-work');
  const lines = get('skill-lines');
  const search = get('find-tool');
  const clear = get('clear-tool');
  const status = get('skill-status');
  const empty = document.querySelector('.empty-search');
  let area = Math.max(
    0,
    families.findIndex((item) => item.icon === 'robot'),
  );
  let selected = families[area].tools[0];
  let matches = searchTools('');
  let saved;
  let artwork;

  families.forEach((family, i) => {
    const button = document.createElement('button');
    button.setAttribute('aria-controls', 'skill-options');
    button.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[family.icon]}"/></svg>
      ${family.name}<span aria-hidden="true"></span>`;
    button.onclick = () => chooseArea(i);
    groups.append(button);
    picker.add(new Option(family.name, i));
  });
  picker.onchange = () => chooseArea(Number(picker.value));
  function stepArea(direction) {
    const available = families.map((_, i) => i).filter((i) => matches[i].length);
    chooseArea(available[(available.indexOf(area) + available.length + direction) % available.length]);
  }
  get('prev-area').onclick = () => stepArea(-1);
  get('next-area').onclick = () => stepArea(1);

  function chooseArea(index, tool = matches[index][0]) {
    area = index;
    picker.value = String(area);
    get('prev-area').disabled = get('next-area').disabled =
      matches.filter((items) => items.length).length < 2;
    Array.from(groups.children).forEach((button, i) => {
      button.setAttribute('aria-pressed', i === area);
      button.disabled = picker.options[i].disabled = !matches[i].length;
      button.lastElementChild.textContent = matches[i].length;
    });
    options.replaceChildren(
      ...matches[area].map((item) => {
        const node = document.createElement('button');
        node.textContent = item.name;
        node.setAttribute('aria-controls', 'skill-profile');
        node.onclick = () => chooseTool(item);
        return node;
      }),
    );
    chooseTool(tool);
  }

  function chooseTool(tool) {
    selected = tool;
    Array.from(options.children).forEach((button, i) =>
      button.setAttribute('aria-pressed', matches[area][i] === selected),
    );
    const project = projects.find((item) => item.art === tool.project);
    get('skill-name').textContent = tool.name;
    get('skill-note').textContent = tool.note;
    work.hidden = !project;
    work.firstElementChild.textContent = project?.title || '';
    work.onclick = project ? () => openProject(project) : null;
    const art = tool.art;
    if (artwork !== art) {
      const canvas = profile.querySelector('canvas');
      illustrate(canvas, art);
      if (artwork && !motion.matches) {
        canvas.getAnimations().forEach((animation) => animation.cancel());
        canvas.animate([{ opacity: 0.5 }, { opacity: 1 }], { duration: 200 });
      }
      artwork = art;
    }
    if (!motion.matches) {
      const body = profile.querySelector('.skill-body');
      body.getAnimations().forEach((animation) => animation.cancel());
      body.animate(
        [
          { opacity: 0.3, transform: 'translateY(5px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 220 },
      );
    }
    drawConnections(true);
    const count = matches.flat().length;
    const results = search.value ? count + (count === 1 ? ' match. ' : ' matches. ') : '';
    status.textContent = results + families[area].name + '. ' + tool.name + '. ' + tool.note;
  }

  // Use actual button positions so text wrapping and font loading never
  // disconnect the active branch. The mobile view uses a compact list.
  function drawConnections(animate = false) {
    const bounds = lines.getBoundingClientRect();
    if (!bounds.width) {
      lines.replaceChildren();
      return;
    }
    const anchor = (el, edge) => {
      const rect = el.getBoundingClientRect();
      return [rect[edge] - bounds.left, rect.top + rect.height / 2 - bounds.top];
    };
    function path([x, y], [u, v]) {
      const dx = (u - x) * 0.54;
      return `M${x},${y} C${x + dx},${y} ${u - dx},${v} ${u},${v}`;
    }
    const origin = anchor(groups.children[area], 'right');
    const active = options.querySelector('[aria-pressed="true"]');
    const branches = Array.from(options.children).map(
      (button, i) => `<path data-branch="${i}" d="${path(origin, anchor(button, 'left'))}"/>`,
    );
    const from = path(origin, anchor(active, 'left'));
    const to = path(anchor(active, 'right'), anchor(profile, 'left'));
    const route = from + ' ' + to;
    // The profile may have changed size without moving its centre.
    if (!animate && lines.querySelector('.route')?.getAttribute('d') === route) return;
    const pulse = animate && !motion.matches ? `<path class="pulse" pathLength="1" d="${route}"/>` : '';
    lines.innerHTML = branches.join('') + `<path class="route" d="${route}"/>` + pulse;
  }
  const resize = new ResizeObserver(() => drawConnections());
  for (const element of [browser, groups, options, profile]) resize.observe(element);
  function highlight(event) {
    const i = Array.from(options.children).indexOf(event.target);
    lines.querySelector('.lit')?.classList.remove('lit');
    lines.querySelector(`[data-branch="${i}"]`)?.classList.add('lit');
  }
  options.onpointerover = options.onpointerleave = options.onfocusin = highlight;
  options.onfocusout = () => lines.querySelector('.lit')?.classList.remove('lit');

  function filter() {
    const query = search.value.trim();
    clear.hidden = !search.value;
    if (query && !saved) saved = { area, selected };
    matches = searchTools(query);
    const results = matches.flat();
    browser.hidden = !results.length;
    empty.hidden = !browser.hidden;
    if (browser.hidden) {
      status.textContent = 'No matching tools or skills.';
      return;
    }
    if (!query && saved) {
      chooseArea(saved.area, saved.selected);
      saved = null;
      return;
    }
    // Prefer a named tool to a match in an area or one of its aliases.
    const direct = results.find((tool) => normalise(tool.name) === normalise(query));
    const tool = direct || (results.includes(selected) ? selected : results[0]);
    chooseArea(
      matches.findIndex((list) => list.includes(tool)),
      tool,
    );
  }
  function reset() {
    search.value = '';
    filter();
    search.focus({ preventScroll: true });
  }
  search.oninput = filter;
  search.onkeydown = (event) => {
    if (event.key === 'Escape' && search.value) {
      event.preventDefault();
      reset();
    }
    if (event.key === 'Enter' && !browser.hidden) options.querySelector('[aria-pressed="true"]').focus();
  };
  clear.onclick = empty.querySelector('button').onclick = reset;

  for (const list of [groups, options]) {
    list.onkeydown = (event) => {
      const buttons = Array.from(list.querySelectorAll('button:enabled'));
      const index = buttons.indexOf(event.target);
      const next = {
        ArrowUp: (index + buttons.length - 1) % buttons.length,
        ArrowDown: (index + 1) % buttons.length,
        Home: 0,
        End: buttons.length - 1,
      }[event.key];
      if (next !== undefined) {
        event.preventDefault();
        buttons[next].focus();
        buttons[next].click();
      } else if (event.key === 'ArrowRight' && list === groups) {
        options.querySelector('[aria-pressed="true"]').focus();
      } else if (event.key === 'ArrowLeft' && list === options) {
        (picker.offsetWidth ? picker : groups.children[area]).focus();
      }
    };
  }
  chooseArea(area);
}

const compactCount = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 2 });
const fullCount = new Intl.NumberFormat('en');
const monthLabel = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const dayLabel = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const units = { '': 1, K: 1000, M: 1000000, B: 1000000000 };

function readCount(value) {
  const match = /^(\d+(?:\.\d+)?)\s*([KMB]?)$/i.exec(String(value).trim().replaceAll(',', ''));
  return match ? Number(match[1]) * units[match[2].toUpperCase()] : NaN;
}

function caseUrl(page, index) {
  return `${page}?case=${index + 1}`;
}

function requestedCase(length) {
  const key = new URLSearchParams(location.search).get('case') ?? '1';
  return /^[1-9]\d*$/.test(key) && Number(key) <= length ? Number(key) - 1 : -1;
}

function chartDates(history) {
  const boundaries = [history?.start_date, history?.end_date];
  const dates = boundaries.map(value => new Date(`${value}T00:00:00Z`));
  const valid = dates.every((date, i) => Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === boundaries[i]);
  return valid && dates[0] < dates[1] ? dates : null;
}

function chartPath(points) {
  const commands = [`M${points[0].x} ${points[0].y}`];
  for (let i = 1; i < points.length; i++) {
    const previous = points[i - 1];
    const next = points[i];
    const width = next.x - previous.x;
    commands.push(`C${previous.x + width * .4} ${previous.y} ${next.x - width * .4} ${next.y} ${next.x} ${next.y}`);
  }
  return commands.join(' ');
}

// Keep close endpoint labels readable while leaving their dots at the true values.
function endpointLabels(first, second) {
  if (Math.abs(first - second) >= 18) return [first, second];
  const middle = Math.max(18, Math.min(92, (first + second) / 2));
  return first <= second ? [middle - 9, middle + 9] : [middle + 9, middle - 9];
}

function drawChart(card, entry) {
  const trend = card.querySelector('.trend');
  const svg = trend.querySelector('svg');
  const groups = [...svg.querySelectorAll('[data-series]')];
  const series = groups.map(group => {
    const key = group.dataset.series;
    return [...(entry.history?.[key] ?? []), entry[key]].map(readCount);
  });
  const dates = chartDates(entry.history);
  if (!dates || series.some(values => values.length < 2 || !values.every(Number.isFinite))) {
    trend.hidden = true;
    card.querySelector('.trend-empty').hidden = false;
    return;
  }
  const maximum = Math.max(1, ...series.flat());
  const height = value => 100 - 90 * value / maximum;
  const ends = series.map(values => [values[0], values.at(-1)]);
  const labelHeights = [0, 1].map(side => endpointLabels(height(ends[0][side]), height(ends[1][side])));
  groups.forEach((group, index) => {
    const values = series[index];
    const points = values.map((value, i) => ({ x: 240 * i / (values.length - 1), y: height(value) }));
    group.querySelector('path').setAttribute('d', chartPath(points));
    const dots = group.querySelectorAll('circle');
    group.querySelectorAll('text').forEach((label, side) => {
      const value = ends[index][side];
      dots[side].setAttribute('cy', height(value));
      label.setAttribute('y', labelHeights[side][index]);
      label.textContent = compactCount.format(value);
    });
  });
  const dateLabel = dates.every(date => date.getUTCDate() === 1) ? monthLabel : dayLabel;
  trend.querySelectorAll('time').forEach((time, i) => {
    const date = dates[i];
    time.dateTime = date.toISOString().slice(0, 10);
    time.textContent = dateLabel.format(date);
  });
  const [search, ai] = ends.map(pair => pair.map(value => fullCount.format(value)));
  svg.setAttribute('aria-label', `Trend from ${dayLabel.format(dates[0])} to ${dayLabel.format(dates[1])}. Monthly traditional searches go from ${search[0]} to ${search[1]}. AI requests go from ${ai[0]} to ${ai[1]}.`);
}

function renderCard(template, entry, index) {
  const card = template.content.firstElementChild.cloneNode(true);
  card.id = `case-${index + 1}-opportunity`;
  const heading = card.querySelector('h2');
  heading.id = `case-${index + 1}-title`;
  heading.textContent = entry.title;
  card.setAttribute('aria-labelledby', heading.id);
  const caseLabel = `Case #${index + 1}`;
  card.querySelector('.case-label').textContent = caseLabel;
  card.querySelector('.problem-result p').textContent = entry.subtitle;
  for (const field of ['search', 'ai_requests']) {
    card.querySelector(`[data-field="${field}"]`).textContent = compactCount.format(readCount(entry[field]));
  }
  const score = card.querySelector('.opportunity-score');
  score.dataset.score = entry.score.toFixed(1);
  score.dataset.level = entry.score < 6 ? 'low' : entry.score < 8 ? 'medium' : 'high';
  score.prepend(score.dataset.score);
  card.querySelector('.result-details a').href = caseUrl('details.html', index);
  drawChart(card, entry);
  return card;
}

function setActive(card, active) {
  card.inert = !active;
  if (active) card.removeAttribute('aria-hidden');
  else card.setAttribute('aria-hidden', 'true');
}

function renderCarousel(cases, activeIndex) {
  const demo = document.querySelector('.demo');
  const stage = demo.querySelector('.demo-stage');
  const deck = demo.querySelector('.case-deck');
  const viewport = deck.querySelector('.case-viewport');
  const template = document.querySelector('#case-card');
  const cards = cases.map((entry, index) => renderCard(template, entry, index));
  cards.forEach((card, index) => setActive(card, index === activeIndex));
  viewport.append(...cards);

  const previous = deck.querySelector('.case-previous');
  const next = deck.querySelector('.case-next');
  previous.hidden = next.hidden = cards.length < 2;
  const searchText = demo.querySelector('.search-text');
  const searchLabel = demo.querySelector('.search-label');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  let run = 0;

  async function playQueries() {
    const current = ++run;
    const { requests = [] } = cases[activeIndex];
    stage.hidden = !requests.length;
    if (!requests.length) return;
    let index = 0;
    while (current === run) {
      const { query, count } = requests[index];
      searchLabel.hidden = count == null;
      searchLabel.textContent = count == null ? '' : `${count} searching`;
      if (reducedMotion.matches) {
        searchText.textContent = query;
        return;
      }
      searchText.textContent = '';
      for (const char of query) {
        if (current !== run) return;
        searchText.textContent += char;
        await wait(22);
      }
      await wait(550);
      index = (index + 1) % requests.length;
    }
  }

  function switchCase(direction) {
    const outgoing = cards[activeIndex];
    activeIndex = (activeIndex + direction + cards.length) % cards.length;
    const incoming = cards[activeIndex];
    const left = 'calc(-100% - 1rem)';
    const right = 'calc(100% + 1rem)';
    incoming.classList.add('preparing');
    incoming.style.setProperty('--case-offset', direction > 0 ? right : left);
    incoming.getBoundingClientRect();
    incoming.classList.remove('preparing');
    outgoing.style.setProperty('--case-offset', direction > 0 ? left : right);
    setActive(outgoing, false);
    setActive(incoming, true);
    const url = new URL(location.href);
    url.searchParams.set('case', activeIndex + 1);
    history.replaceState(history.state, '', url);
    deck.querySelector('[role="status"]').textContent = `Case ${activeIndex + 1}. ${cases[activeIndex].title}`;
    playQueries();
  }

  previous.addEventListener('click', () => switchCase(-1));
  next.addEventListener('click', () => switchCase(1));
  viewport.addEventListener('click', event => {
    const card = event.target.closest('.opportunity:not([inert])');
    if (card && !event.target.closest('a') && !window.getSelection().toString()) {
      card.querySelector('.result-details a').click();
    }
  });

  deck.hidden = false;
  reducedMotion.addEventListener('change', playQueries);
  playQueries();
}

function textElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function renderDetails(article, entry, index) {
  document.title = `${entry.title} | Worth solving`;
  document.querySelector('.detail-back').href = caseUrl('index.html', index);
  article.append(
    textElement('p', `Case #${index + 1}`, 'case-label'),
    textElement('h1', entry.title),
    textElement('p', entry.subtitle, 'detail-intro')
  );
  for (const detail of entry.details ?? []) {
    const section = document.createElement('section');
    const title = textElement('h2', detail.heading);
    if (detail.show_score) title.append(' ', textElement('span', `${entry.score.toFixed(1)} / 10`));
    section.append(title);
    for (const paragraph of detail.paragraphs ?? []) section.append(textElement('p', paragraph));
    const links = document.createElement('p');
    for (const source of detail.sources ?? []) {
      if (!/^https?:\/\//i.test(source.url)) continue;
      const link = textElement('a', source.label);
      link.href = source.url;
      if (links.childNodes.length) links.append(' · ');
      links.append(link);
    }
    if (links.childNodes.length) section.append(links);
    article.append(section);
  }
  if (entry.requests?.length) {
    const section = document.createElement('section');
    const list = document.createElement('ul');
    list.append(...entry.requests.map(request => textElement('li', request.query)));
    section.append(textElement('h2', 'Example requests'), list);
    article.append(section);
  }
  article.hidden = false;
}

function showMessage(message) {
  const status = document.querySelector('.case-message');
  status.textContent = message;
  status.hidden = false;
}

async function start() {
  try {
    const response = await fetch('cases.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Could not load cases.json (HTTP ${response.status})`);
    const { cases } = await response.json();
    if (!Array.isArray(cases)) throw new Error('Expected a cases array in cases.json');
    if (!cases.length) return showMessage('No cases are available yet.');
    const article = document.querySelector('.detail-content');
    const index = requestedCase(cases.length);
    if (article) {
      if (index < 0) return showMessage('This case could not be found.');
      renderDetails(article, cases[index], index);
    } else {
      renderCarousel(cases, Math.max(0, index));
    }
  } catch (error) {
    console.error(error);
    showMessage(location.protocol === 'file:'
      ? 'Open the site through a local web server to load the cases.'
      : 'Cases could not be loaded. Reload the page to try again.');
  }
}

const earlyAccessForm = document.querySelector('.early-access-form');
if (earlyAccessForm) {
  const email = earlyAccessForm.querySelector('input[type="email"]');
  const button = earlyAccessForm.querySelector('button');
  const hint = document.querySelector('#early-access-hint');

  earlyAccessForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!email.checkValidity()) {
      hint.textContent = email.validity.valueMissing
        ? 'Please enter your email address.'
        : 'Please enter a valid email address.';
      email.setAttribute('aria-invalid', 'true');
      email.focus();
      return;
    }
    hint.textContent = '';
    email.removeAttribute('aria-invalid');
    email.disabled = true;
    button.disabled = true;
    button.textContent = 'Done';
  });
  email.addEventListener('input', () => {
    hint.textContent = '';
    email.removeAttribute('aria-invalid');
  });
}

start();

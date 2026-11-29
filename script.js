const cases = [
  {
    queries: [
      'How to find a specific screenshot among thousands',
      'How to automatically organize screenshots',
      'App to search screenshots by content',
      'How to search screenshots by text',
      'How to find an old screenshot on my phone',
      'Best way to organize screenshots automatically',
      'Find a screenshot without scrolling through photos'
    ],
    searchCounts: [156, 243, 189, 317, 128, 204, 175]
  },
  {
    queries: [
      'where’s my refund',
      'how do i check my federal tax refund status',
      'how long after filing will i get my tax refund',
      'irs refund says still processing what does that mean',
      'irs says refund sent but it’s not in my bank account',
      'why is my tax refund taking longer than last year',
      'I filed a month ago and still haven’t gotten my refund. Should I wait or call the IRS?'
    ],
    searchCounts: [284, 196, 327, 158, 241, 173, 302]
  }
];
const demo = document.querySelector('.demo');
const searchLabel = document.querySelector('.search-label');
const searchText = document.querySelector('.search-text');
const caseDeck = document.querySelector('.case-deck');
const previousCaseButton = document.querySelector('.case-previous');
const nextCaseButton = document.querySelector('.case-next');
const caseStatus = document.querySelector('#case-status');
const opportunities = [...document.querySelectorAll('.opportunity')];
const screenshotOpportunity = opportunities[0];
const screenshotDetails = screenshotOpportunity.querySelector('.result-details a');
screenshotOpportunity.addEventListener('click', event => {
  if (event.target.closest('a') || window.getSelection().toString()) return;
  window.location.href = screenshotDetails.href;
});
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.trend').forEach(trend => {
  if (!trend.hasAttribute('data-start') || !trend.hasAttribute('data-end')) return;
  const start = Number(trend.dataset.start);
  const change = (Number(trend.dataset.end) - start) / start;
  trend.dataset.direction = change <= -0.1 ? 'down' : change >= 0.1 ? 'up' : 'stable';
});
document.querySelectorAll('.opportunity-score').forEach(score => {
  const value = Number(score.dataset.score);
  score.dataset.level = value < 6 ? 'low' : value < 8 ? 'medium' : 'high';
});
const now = new Date();
const trendDates = [new Date(now.getFullYear(), now.getMonth() - 6, 1), new Date(now.getFullYear(), now.getMonth(), 1)];
const monthFormatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' });
document.querySelectorAll('.chart-labels').forEach(labels => {
  labels.querySelectorAll('time').forEach((label, index) => {
    const date = trendDates[index];
    label.dateTime = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    label.textContent = monthFormatter.format(date);
  });
});
let activeCase = 0;
let run = 0;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function showFinal() {
  demo.classList.remove('analyzing');
  demo.classList.add('finished');
  caseDeck.hidden = false;
}

async function playQueries() {
  const current = ++run;
  const { queries, searchCounts } = cases[activeCase];
  if (reducedMotion.matches) {
    searchText.textContent = queries[0];
    searchLabel.textContent = `${searchCounts[0]} searching`;
    return;
  }
  while (current === run) {
    for (const [index, query] of queries.entries()) {
      searchLabel.textContent = `${searchCounts[index]} searching`;
      searchText.textContent = '';
      for (const char of query) {
        if (current !== run) return;
        searchText.textContent += char;
        await wait(22);
      }
      await wait(550);
      if (current !== run) return;
    }
  }
}

function switchCase(direction) {
  const targetCase = (activeCase + direction + cases.length) % cases.length;
  const previousOpportunity = opportunities[activeCase];
  const opportunity = opportunities[targetCase];
  opportunity.classList.add('preparing');
  opportunity.style.setProperty('--case-offset', direction > 0 ? 'calc(100% + 1rem)' : 'calc(-100% - 1rem)');
  opportunity.getBoundingClientRect();
  opportunity.classList.remove('preparing');
  previousOpportunity.style.setProperty('--case-offset', direction > 0 ? 'calc(-100% - 1rem)' : 'calc(100% + 1rem)');
  previousOpportunity.inert = true;
  previousOpportunity.setAttribute('aria-hidden', 'true');
  activeCase = targetCase;
  opportunity.inert = false;
  opportunity.removeAttribute('aria-hidden');
  caseStatus.textContent = `Case ${activeCase + 1}. ${opportunity.querySelector('h2').textContent}`;
  playQueries();
}

previousCaseButton.addEventListener('click', () => switchCase(-1));
nextCaseButton.addEventListener('click', () => switchCase(1));
if (new URLSearchParams(window.location.search).get('case') === '2') switchCase(1);

reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) showFinal();
  playQueries();
});

if (reducedMotion.matches) {
  showFinal();
} else {
  demo.classList.add('analyzing');
  setTimeout(showFinal, 1000);
}
playQueries();

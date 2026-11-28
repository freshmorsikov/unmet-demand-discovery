const queries = [
  'How to find a specific screenshot among thousands',
  'How to automatically organize screenshots',
  'App to search screenshots by content',
  'How to search screenshots by text',
  'How to find an old screenshot on my phone',
  'Best way to organize screenshots automatically',
  'Find a screenshot without scrolling through photos'
];
const demo = document.querySelector('.demo');
const searchCounts = [156, 243, 189, 317, 128, 204, 175];
const searchLabel = document.querySelector('.search-label');
const searchText = document.querySelector('.search-text');
const opportunity = document.querySelector('.opportunity');
opportunity.addEventListener('click', event => {
  if (event.target.closest('a') || window.getSelection().toString()) return;
  window.location.href = opportunity.querySelector('.result-details a').href;
});
const results = [...document.querySelectorAll('.result-card')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const trend = document.querySelector('.trend');
const trendChange = (Number(trend.dataset.end) - Number(trend.dataset.start)) / Number(trend.dataset.start);
trend.dataset.direction = trendChange <= -0.1 ? 'down' : trendChange >= 0.1 ? 'up' : 'stable';
const opportunityScore = document.querySelector('.opportunity-score');
const scoreValue = Number(opportunityScore.dataset.score);
opportunityScore.dataset.level = scoreValue < 6 ? 'low' : scoreValue < 8 ? 'medium' : 'high';
const now = new Date();
const trendDates = [new Date(now.getFullYear(), now.getMonth() - 6, 1), new Date(now.getFullYear(), now.getMonth(), 1)];
const monthFormatter = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' });
document.querySelectorAll('.chart-labels time').forEach((label, index) => {
  const date = trendDates[index];
  label.dateTime = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  label.textContent = monthFormatter.format(date);
});
let run = 0;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function showFinal() {
  demo.classList.remove('analyzing');
  demo.classList.add('finished');
  opportunity.hidden = false;
  results.forEach(result => { result.style.visibility = ''; result.classList.remove('reveal'); });
}

async function play() {
  const current = ++run;
  if (reducedMotion.matches) {
    searchText.textContent = queries[0];
    searchLabel.textContent = `${searchCounts[0]} searching`;
    showFinal();
    return;
  }
  demo.classList.remove('finished');
  demo.classList.add('analyzing');
  opportunity.hidden = true;
  searchText.textContent = '';
  wait(3000).then(() => {
    if (current === run) showFinal();
  });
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
reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) { ++run; showFinal(); } });
play();

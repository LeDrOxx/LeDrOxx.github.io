const apps = {
  oomco: ['Oman Oil', '100K+ installs', 'Fuel cards, online top-ups and a station finder for drivers in Oman.', 'Open in Google Play', 'https://play.google.com/store/apps/details?id=com.oomcoapp'],
  gifty: ['Gifty DZ', '100K+ installs', 'Digital gifting in Algeria. I made it render faster and built Gifty Plus.', 'Open in Google Play', 'https://play.google.com/store/apps/details?id=com.gifty.pro.android'],
  ennahar: ['Ennahar Online', '100K+ installs', 'Algerian news with push notifications and cached articles.', 'Open in Google Play', 'https://play.google.com/store/apps/details?id=com.ennahar.androidapp'],
  raaz: ['Raaz Financials', 'Personal finance', 'Accounts, budgets and spending in one place.', 'Open in the App Store', 'https://apps.apple.com/us/app/raaz-financials/id6758565080'],
  ksa: ['OOMCO KSA', 'Fuel and offers', 'The Oman Oil app for Saudi Arabia, with local offers.', 'Open in the App Store', 'https://apps.apple.com/om/app/oomco-ksa/id6746410218'],
  aligner: ['Aligner Steps', 'Health', 'Keeps orthodontic patients on track with reminders and progress.', 'See my experience', '#experience'],
  offerlik: ['Offerlik', 'Deals marketplace', 'One app for shoppers, one for merchants, linked by QR codes.', 'See my experience', '#experience'],
  rift: ['Rift', 'My own product', 'Run Claude Code, a terminal, git and simulators from your phone.', 'Visit the Rift site', 'https://www.riftassistant.com'],
};

const $ = (id) => document.getElementById(id);
const home = $('home');
const opened = $('opened');
let from = null;

function open(button) {
  const [name, tag, text, label, href] = apps[button.dataset.app];
  const icon = button.querySelector('img');
  const a = icon.getBoundingClientRect();
  const s = home.parentElement.getBoundingClientRect();
  from = button;
  $('o-icon').src = icon.src;
  $('o-name').textContent = name;
  $('o-tag').textContent = tag;
  $('o-text').textContent = text;
  $('o-link').textContent = label;
  $('o-link').href = href;
  opened.style.setProperty('--x', `${a.left + a.width / 2 - s.left}px`);
  opened.style.setProperty('--y', `${a.top + a.height / 2 - s.top}px`);
  opened.hidden = false;
  opened.classList.add('anim');
  home.inert = true;
  $('o-name').focus({ preventScroll: true });
}

function close() {
  if (opened.hidden) return;
  opened.hidden = true;
  home.inert = false;
  from?.focus({ preventScroll: true });
}

home.addEventListener('click', (e) => {
  const button = e.target.closest('.app');
  if (button) open(button);
});
$('o-close').addEventListener('click', close);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

const tick = () => {
  const d = new Date();
  $('clock').textContent = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
};
tick();
setInterval(tick, 10000);

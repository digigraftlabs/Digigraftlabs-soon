// Countdown target: change this date to your planned launch date (YYYY, M-1, D, H, M, S)
// Example: new Date(2026, 2, 1) => March 1, 2026 (months are 0-indexed)
const LAUNCH_DATE = new Date(2026, 2, 1, 12, 0, 0);

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const msgEl = document.getElementById('msg');
const form = document.getElementById('subscribeForm');
const emailInput = document.getElementById('email');
const yearEl = document.getElementById('year');

// set current year in footer
if (yearEl) yearEl.textContent = new Date().getFullYear();

function pad(n){ return String(n).padStart(2,'0'); }

function updateCountdown(){
  const now = new Date();
  const diff = LAUNCH_DATE - now;

  if (diff <= 0) {
    daysEl.textContent = '00';
    hoursEl.textContent = '00';
    minutesEl.textContent = '00';
    secondsEl.textContent = '00';
    msgEl.textContent = 'We have launched! Visit our site.';
    // stop interval if you want
    return;
  }

  const s = Math.floor(diff / 1000);
  const days = Math.floor(s / (3600 * 24));
  const hours = Math.floor((s % (3600 * 24)) / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

updateCountdown();
const intervalId = setInterval(updateCountdown, 1000);

// Simple client-side subscribe handler (no backend included).
form.addEventListener('submit', function(e){
  e.preventDefault();
  const email = emailInput.value.trim();
  if (!validateEmail(email)) {
    showMessage('Please enter a valid email address.', true);
    return;
  }

  // Example: store locally. Replace this with API call to send email to your service.
  try {
    const saved = JSON.parse(localStorage.getItem('digigraft_subscribers') || '[]');
    if (!saved.includes(email)) {
      saved.push(email);
      localStorage.setItem('digigraft_subscribers', JSON.stringify(saved));
    }
    emailInput.value = '';
    showMessage('Thanks — we will notify you!', false);
  } catch (err) {
    showMessage('Unable to save your email locally. Please try again.', true);
    console.error(err);
  }
});

function validateEmail(email) {
  // simple, permissive regex
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

let msgTimeout = null;
function showMessage(text, isError){
  msgEl.textContent = text;
  msgEl.style.color = isError ? '#ffb4b4' : '';
  if (msgTimeout) clearTimeout(msgTimeout);
  msgTimeout = setTimeout(()=> { msgEl.textContent = ''; }, 7000);
}
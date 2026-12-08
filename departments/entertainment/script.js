const activity = document.getElementById('activity');
const time = document.getElementById('time');
const total = document.getElementById('total');
const result = document.getElementById('result');
const seats = document.getElementById('seats');
const quantity = document.getElementById('quantity');
let count = seats ? 0 : 1;
let selected = [];
function updateTotal() {
  total.textContent = Number(activity.selectedOptions[0].dataset.price) * count + ' EGP';
  if (quantity) quantity.textContent = count;
  result.textContent = '';
}
function createSeats() {
  if (!seats) return;
  seats.replaceChildren(); selected = []; count = 0;
  for (let i = 0; i < 32; i++) {
    const label = 'ABCD'[Math.floor(i / 8)] + (i % 8 + 1);
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = label;
    button.setAttribute('aria-pressed', 'false');
    button.disabled = (i + activity.selectedIndex + time.selectedIndex) % 7 === 2;
    button.addEventListener('click', function () {
      if (selected.includes(label)) {
        selected = selected.filter(s => s !== label);
        button.setAttribute('aria-pressed', 'false');
      } else {
        if (selected.length >= 6) { result.textContent = 'Please choose up to 6 seats.'; return; }
        selected.push(label); button.setAttribute('aria-pressed', 'true');
      }
      count = selected.length; updateTotal();
    });
    seats.appendChild(button);
  }
}
activity.addEventListener('change', function () { createSeats(); updateTotal(); });
time.addEventListener('change', function () { createSeats(); updateTotal(); });
if (quantity) {
  document.getElementById('minus').addEventListener('click', () => { count = Math.max(1, count - 1); updateTotal(); });
  document.getElementById('plus').addEventListener('click', () => { count = Math.min(6, count + 1); updateTotal(); });
}
document.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => {
  activity.value = button.dataset.choice; createSeats(); updateTotal();
  document.getElementById('booking').scrollIntoView({behavior:'smooth'});
}));
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  document.querySelectorAll('[data-category]').forEach(card => { card.hidden = button.dataset.filter !== 'All' && card.dataset.category !== button.dataset.filter; });
}));
document.getElementById('booking-form').addEventListener('submit', event => {
  event.preventDefault();
  if (!count) { result.textContent = 'Please select at least one seat.'; return; }
  result.textContent = 'Demo selection confirmed: ' + activity.selectedOptions[0].textContent + ' · ' + time.value + ' · ' + (seats ? 'Seats ' + selected.join(', ') : count + ' selected') + ' · ' + total.textContent + '. No real reservation was made.';
});
createSeats(); updateTotal();

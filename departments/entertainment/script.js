// A simple front-end booking demonstration. No data is sent anywhere.
const form = document.getElementById('booking-form');
const activity = document.getElementById('activity');
const quantity = document.getElementById('quantity');
const time = document.getElementById('time');
const total = document.getElementById('total');
const result = document.getElementById('result');
function updateTotal() {
    const price = Number(activity.selectedOptions[0].dataset.price);
    total.textContent = (price * Number(quantity.value)) + ' EGP';
    result.textContent = '';
}
activity.addEventListener('change', updateTotal);
quantity.addEventListener('change', updateTotal);
time.addEventListener('change', updateTotal);
document.querySelectorAll('[data-choice]').forEach(function(button) {
    button.addEventListener('click', function() {
        activity.value = button.dataset.choice;
        updateTotal();
        document.getElementById('booking').scrollIntoView({behavior: 'smooth'});
        activity.focus({preventScroll: true});
    });
});
form.addEventListener('submit', function(event) {
    event.preventDefault();
    result.textContent = 'Demo selection: ' + activity.selectedOptions[0].textContent + ' at ' + time.value + ', quantity: ' + quantity.value + '. Total: ' + total.textContent + '. No real reservation was made.';
});
updateTotal();

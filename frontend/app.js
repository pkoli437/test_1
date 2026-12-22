const list = document.getElementById('doctorList');
const select = document.getElementById('doctorSelect');
const form = document.getElementById('bookForm');
const message = document.getElementById('message');

form.elements.date.min = new Date().toLocaleDateString('en-CA');

async function loadDoctors() {
  try {
    const res = await fetch('/api/doctors');
    const doctors = await res.json();
    list.innerHTML = '';
    doctors.forEach(d => {
      const li = document.createElement('li');
      li.textContent = `${d.name}, ${d.speciality}`;
      list.appendChild(li);
      select.add(new Option(li.textContent, d.id));
    });
  } catch {
    list.textContent = 'Could not load doctors. Check that the backend is running.';
  }
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  try {
    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json();
    if (!res.ok) { message.textContent = data.error; return; }
    message.textContent = `Booked with ${data.doctor} on ${data.date}. Booking number ${data.id}.`;
    form.reset();
  } catch {
    message.textContent = 'Booking failed. Check that the backend is running.';
  }
});

loadDoctors();

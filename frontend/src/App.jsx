import { useEffect, useState } from 'react';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

export default function App() {
  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState('');
  const today = new Date().toLocaleDateString('en-CA');

  useEffect(() => {
    fetch(`${API}/api/doctors`)
      .then(res => res.json())
      .then(setDoctors)
      .catch(() => setMessage('Could not reach the backend. Wait a minute and reload.'));
  }, []);

  async function book(e) {
    e.preventDefault();
    const form = e.target;
    try {
      const res = await fetch(`${API}/api/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const data = await res.json();
      if (!res.ok) return setMessage(data.error);
      setMessage(`Booked with ${data.doctor} on ${data.date}. Booking number ${data.id}.`);
      form.reset();
    } catch {
      setMessage('Booking failed. Could not reach the backend.');
    }
  }

  return (
    <main>
      <header><strong>OLEDE</strong> Healthcare</header>
      <section className="hero">
        <h1>Book a doctor’s visit</h1>
        <p>Choose a doctor and pick a date.</p>
      </section>
      <h2>Our doctors</h2>
      <ul>{doctors.map(d => <li key={d.id}>{d.name}, {d.speciality}</li>)}</ul>
      <h2>Book a visit</h2>
      <form onSubmit={book}>
        <label>Your name <input name="name" required /></label>
        <label>Doctor
          <select name="doctorId" required>{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select>
        </label>
        <label>Date <input name="date" type="date" min={today} required /></label>
        <button>Book visit</button>
      </form>
      <p role="status">{message}</p>
      <footer>Demo site with sample data.</footer>
    </main>
  );
}

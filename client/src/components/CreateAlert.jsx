import { useState } from 'react';

function CreateAlert({ token, onCreated }) {
  const [movieName, setMovieName] = useState('');
  const [budgetPerTicket, setBudgetPerTicket] = useState('');
  const [showtimeWindow, setShowtimeWindow] = useState('Any');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
  e.preventDefault();
  setError('');
  const res = await fetch('http://localhost:5001/api/alerts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      movieName,
      city: 'Indore',
      budgetPerTicket: Number(budgetPerTicket),
      showtimeWindow,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    setError(data.error || 'Could not create alert');
    return;
  }
  setMovieName('');
  setBudgetPerTicket('');
  setShowtimeWindow('Any');
  onCreated();
}

  return (
    <div>
      <h2>Create alert</h2>
      <form onSubmit={handleSubmit}>
        <input value={movieName} onChange={(e) => setMovieName(e.target.value)} placeholder="Movie name" required />
        <input type="number" min="1" value={budgetPerTicket} onChange={(e) => setBudgetPerTicket(e.target.value)} placeholder="Budget per ticket (₹)" required />
        <select value={showtimeWindow} onChange={(e) => setShowtimeWindow(e.target.value)}>
          <option value="Any">Any time</option>
          <option value="Morning">Morning (before 12 PM)</option>
          <option value="Afternoon">Afternoon (12–5 PM)</option>
          <option value="Evening">Evening (5–11 PM)</option>
        </select>
        <button type="submit">Create alert</button>
      </form>
      {error && <p>{error}</p>}
    </div>
  );
}

export default CreateAlert;






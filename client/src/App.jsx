import {useEffect, useState} from 'react';
import Login from './components/login.jsx';
import Signup from './components/signup.jsx';



function App() {

  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [page, setPage] = useState('login');
  const [notice, setNotice] = useState('');
  const [serverMessage, setServerMessage] = useState('');
  const [alerts, setAlerts] = useState([]);
  const [alertsError, setAlertsError] = useState('');

  useEffect(() => {
    fetch('http://localhost:5001/api/health')
      .then((res) => res.json())
      .then((data) => setServerMessage(data.message))
      .catch(() => setServerMessage('Server not running'));
  }, []);

  async function loadAlerts() {
  setAlertsError('');
  const res = await fetch('http://localhost:5001/api/alerts', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 401) {
    logout();
    setNotice('Session expired — please log in again.');
    return;
  }
  const data = await res.json();
  if (!res.ok) {
    setAlertsError(data.error || 'Could not load alerts');
    return;
  }
  setAlerts(data);
}

function logout() {
  localStorage.removeItem('token');
  setToken(null);
  setAlerts([]);
  setPage('login');
}

  if (!token) {
    if (page === 'signup') {
      return (
        <Signup
          onSignedUp={() => { setPage('login'); setNotice('Account created — now log in with the same email and password.'); }}
          goLogin={() => setPage('login')}
        />
      );
    }
    return (
      <Login
        notice={notice}
        onLogin={(newToken) => { setToken(newToken); setNotice(''); }}
        goSignup={() => setPage('signup')}
      />
    );
  }

  return (
    <div>
      <h1>Movie Ticket Price Tracker</h1>
      <p>Server says: {serverMessage}</p>
      <p>You are logged in.</p>
      <button type="button" onClick={loadAlerts}>Load my alerts</button>
      <button type="button" onClick={logout}>Log out</button>
      {alertsError && <p>{alertsError}</p>}
      <ul>
        {alerts.map((alert) => (
          <li key={alert._id}>{alert.movieName} — ₹{alert.budgetPerTicket} per ticket ({alert.showtimeWindow})</li>
        ))}
      </ul>
      
    </div>
  );
}

export default App;

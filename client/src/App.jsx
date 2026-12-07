import {useEffect, useState} from 'react';

function App() {
  const [serverMessage, setServerMessage] = useState('Checking Server....');

  useEffect(() => {
    fetch('http://localhost:5001/api/health')
      .then((res) => res.json())
      .then((data) => setServerMessage(data.message))
      .catch(() => setServerMessage('Server not reachable — is it running?'));
  },[]);

    return (
    <div>
      <h1>Movie Ticket Price Tracker</h1>
      <p>Server says: {serverMessage}</p>
    </div>
  );
}
export default App;

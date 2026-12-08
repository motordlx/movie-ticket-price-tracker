import {useState} from 'react';

function Signup({onSignedUp, goLogin}) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');



    async function handleSubmit(e) {
  e.preventDefault();
  setError('');
  const res = await fetch('http://localhost:5001/api/auth/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  const data = await res.json();
  if (!res.ok) {
    setError(data.error || 'Signup failed');
    return;
  }
  onSignedUp();
}

  return (
    <div>
      <h2>Create account</h2>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Sign up</button>
      </form>
      {error && <p>{error}</p>}
      <p>Already have an account? <button type="button" onClick={goLogin}>Log in</button></p>
    </div>
  );
}

export default Signup;








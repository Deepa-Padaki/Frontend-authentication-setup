import { useState } from 'react';

function Login({ onSwitchToSignup }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.status === 200) {
        // Redirect to kodflix-lemon.vercel.app on successful login
        window.location.href = 'https://kodflix-lemon.vercel.app/';
      } else if (response.status === 401) {
        setError('Invalid username or password.');
      } else {
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Failed to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="netflix-form-box">
      <h1>Sign In</h1>
      <form onSubmit={handleSubmit}>
        <div className="netflix-input-group">
          <input
            type="text"
            className="netflix-input"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="netflix-input-group">
          <input
            type="password"
            className="netflix-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <div className="netflix-error">{error}</div>}
        <button type="submit" className="netflix-btn" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
      <div className="netflix-form-footer">
        New to CodeFlix?{' '}
        <span className="netflix-link" onClick={onSwitchToSignup}>
          Sign up now
        </span>
      </div>
    </div>
  );
}

export default Login;

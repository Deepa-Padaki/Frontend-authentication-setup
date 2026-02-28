import { useState } from 'react';

function Signup({ onSwitchToLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (response.status === 201) {
        setSuccess('Account created successfully! Redirecting to login...');
        setTimeout(() => {
          onSwitchToLogin();
        }, 1500);
      } else if (response.status === 409) {
        setError('Username already exists. Please choose another.');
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
      <h1>Sign Up</h1>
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
        {success && <div className="netflix-success">{success}</div>}
        <button type="submit" className="netflix-btn" disabled={loading}>
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
      </form>
      <div className="netflix-form-footer">
        Already have an account?{' '}
        <span className="netflix-link" onClick={onSwitchToLogin}>
          Sign in now
        </span>
      </div>
    </div>
  );
}

export default Signup;

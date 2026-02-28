import { useState } from 'react';
import Signup from './Signup';
import Login from './Login';
import './index.css';

function App() {
  // Show signup form by default when page loads
  const [showLogin, setShowLogin] = useState(false);

  const handleSwitchToLogin = () => {
    setShowLogin(true);
  };

  const handleSwitchToSignup = () => {
    setShowLogin(false);
  };

  return (
    <div className="netflix-container">
      <header className="netflix-header">
        <a href="/" className="netflix-logo">CODEFLIX</a>
      </header>
      <div className="netflix-form-container">
        {showLogin ? (
          <Login onSwitchToSignup={handleSwitchToSignup} />
        ) : (
          <Signup onSwitchToLogin={handleSwitchToLogin} />
        )}
      </div>
    </div>
  );
}

export default App;

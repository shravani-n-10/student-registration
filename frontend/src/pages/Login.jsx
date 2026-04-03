import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../api/config';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [msg, setMsg] = useState({ text: '', color: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (!res.ok) {
        setMsg({ text: data.message, color: 'red' });
        return;
      }

      localStorage.setItem('token', data.token);
      setMsg({ text: 'Login successful!', color: 'green' });
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);
    } catch (err) {
      setMsg({ text: 'Server error. Please try again later.', color: 'red' });
    }
  };

  return (
    <div className="container">
      <div className="auth-container">
        <h1>🔑 Login</h1>
        <p className="subtext">Welcome back to Student Registration</p>
        
        <form onSubmit={handleLogin} className="card">
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter email" required value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input type={showPassword ? "text" : "password"} placeholder="Enter password" required value={password} onChange={e => setPassword(e.target.value)} />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
          <button type="submit" className="btn">Sign In</button>
          {msg.text && <p className={`msg ${msg.color}`}>{msg.text}</p>}
          <p className="auth-msg">
            Don't have an account? <span onClick={() => navigate('/register')}>Register here</span>
          </p>
        </form>
      </div>
    </div>
  );
}

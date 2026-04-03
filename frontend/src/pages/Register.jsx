import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../api/config';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [msg, setMsg] = useState({ text: '', color: '' });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setMsg({ text: 'Passwords do not match!', color: 'red' });
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      
      if (!res.ok) {
        setMsg({ text: data.message, color: 'red' });
        return;
      }

      setMsg({ text: 'Registration successful! Redirecting...', color: 'green' });
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (err) {
      setMsg({ text: 'Server error. Please try again later.', color: 'red' });
    }
  };

  return (
    <div className="container">
      <div className="auth-container">
        <h1>📝 Register</h1>
        <p className="subtext">Create an account to manage students</p>
        
        <form onSubmit={handleRegister} className="card">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" required value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter email" required value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="password-wrapper">
              <input type={showPassword ? "text" : "password"} placeholder="Choose a password" required value={password} onChange={e => setPassword(e.target.value)} />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <div className="password-wrapper">
              <input type={showConfirmPassword ? "text" : "password"} placeholder="Confirm your password" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
              <button type="button" className="password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                {showConfirmPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
          <button type="submit" className="btn">Create Account</button>
          {msg.text && <p className={`msg ${msg.color}`}>{msg.text}</p>}
          <p className="auth-msg">
            Already have an account? <span onClick={() => navigate('/login')}>Login here</span>
          </p>
        </form>
      </div>
    </div>
  );
}

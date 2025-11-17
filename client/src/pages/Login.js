import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { setUserId } = useCart();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        const response = await axios.post('http://localhost:5000/api/auth/login', {
          mobile,
          password
        });
        localStorage.setItem('userId', response.data._id);
        localStorage.setItem('token', response.data.token);
        setUserId(response.data._id);
        navigate('/');
      } else {
        const response = await axios.post('http://localhost:5000/api/auth/register', {
          name,
          mobile,
          password,
          email
        });
        localStorage.setItem('userId', response.data._id);
        localStorage.setItem('token', response.data.token);
        setUserId(response.data._id);
        navigate('/');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred');
    }
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="product-grid-placeholder">
          {/* Placeholder for product grid background */}
        </div>
      </div>
      
      <div className="login-form-container">
        <div className="login-logo">
          <div className="logo-square">blinkit</div>
          <p className="tagline">India's last minute app</p>
        </div>
        
        <h2 className="login-title">Log in or Sign up</h2>
        
        <form onSubmit={handleSubmit} className="login-form">
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="login-input"
                required={!isLogin}
              />
              <input
                type="email"
                placeholder="Enter your email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-input"
              />
            </>
          )}
          
          <input
            type="tel"
            placeholder="+91 Enter mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="login-input"
            required
          />
          
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
            required
          />
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="login-button">
            Continue
          </button>
        </form>
        
        <p className="login-switch">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)} className="switch-link">
            {isLogin ? 'Sign up' : 'Log in'}
          </span>
        </p>
        
        <p className="login-terms">
          By continuing, you agree to our{' '}
          <span className="terms-link">Terms of service</span> &{' '}
          <span className="terms-link">Privacy policy</span>.
        </p>
      </div>
    </div>
  );
};

export default Login;


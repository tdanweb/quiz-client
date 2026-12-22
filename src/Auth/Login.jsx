
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { mainAPI } from '../api';

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
} from 'react-icons/fa';

export default function Login({ onSwitch }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password.');
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${mainAPI}/login`,
        {
          email: form.email.trim().toLowerCase(),
          password: form.password,
        }
      );

      const data = response.data;

      // Expected backend response: { success: true, token: "..." }
      const token = data.token;

      if (!data.success || !token) {
        throw new Error(
          data.message || 'Login failed. Please try again.'
        );
      }

      // Store authentication token
      localStorage.setItem('assesspeak-user-token', token);

      // Redirect to intended page or homepage
      const redirectTo =
        location.state?.from?.pathname || '/';

      navigate(redirectTo, { replace: true });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to login. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {error && (
        <div className="auth-error">{error}</div>
      )}

      <div className="auth-field">
        <label>Email Address</label>

        <div className="auth-input-wrap">
          <FaEnvelope />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div className="auth-field">
        <label>Password</label>

        <div className="auth-input-wrap">
          <FaLock />

          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="auth-submit"
        disabled={loading}
      >
        {loading ? 'Signing in...' : 'Sign In'}
        {!loading && <FaArrowRight />}
      </button>

      <div className="auth-switch">
        Don't have an account?
        <button type="button" onClick={onSwitch}>
          Create Account
        </button>
      </div>
    </form>
  );
}

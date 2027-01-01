
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { mainAPI } from '../api';

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaSpinner,
  FaTimesCircle,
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
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!form.email.trim() || !form.password) {
      setError('Please provide your email/username and password.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await axios.post(
        `${mainAPI}/api/login`,
        {
          email: form.email.trim(),
          password: form.password,
        }
      );

      const data = response.data;

      if (!data.success || !data.token) {
        throw new Error(
          data.message || 'Unable to authenticate your account.'
        );
      }

      // Save user authentication token.
      localStorage.setItem(
        'assesspeak-user-token',
        data.token
      );

      // Optional user information for frontend display.
      localStorage.setItem(
        'assesspeak-user-data',
        JSON.stringify({
          username: data.username,
          fullname: data.fullname,
        })
      );

      // Redirect to intended page or homepage.
      const redirectTo =
        location.state?.from?.pathname || '/assesspeak-user-account/';

      navigate(redirectTo, {
        replace: true,
      });

    } catch (err) {
      console.error('User Login Error:', err);

      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to log in. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>

      {/* Error message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="auth-error"
        >
          <FaTimesCircle style={{ marginRight: 7 }} />
          {error}
        </motion.div>
      )}

      {/* Email / Username */}
      <div className="auth-field">
        <label>Email Address or Username</label>

        <div className="auth-input-wrap">
          <FaEnvelope />

          <input
            type="text"
            name="email"
            placeholder="Enter email or username"
            value={form.email}
            onChange={handleChange}
            autoComplete="username"
            required
            disabled={loading}
          />
        </div>
      </div>

      {/* Password */}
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
            disabled={loading}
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

      {/* Submit */}
      <motion.button
        type="submit"
        className="auth-submit"
        disabled={loading}
        whileTap={{ scale: loading ? 1 : 0.98 }}
      >
        {loading ? (
          <>
            <FaSpinner className="animate-spin" />
            Signing in...
          </>
        ) : (
          <>
            Sign In
            <FaArrowRight />
          </>
        )}
      </motion.button>

      {/* Signup toggle */}
      <div className="auth-switch">
        Don't have an account?

        <button
          type="button"
          onClick={onSwitch}
          disabled={loading}
        >
          Create Account Now!
        </button>
      </div>

    </form>
  );
}
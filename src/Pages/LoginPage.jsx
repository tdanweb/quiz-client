
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Login from '../Auth/Login';
import Signup from '../Auth/Register';
import './auth.css';

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(
    location.pathname !== '/register'
  );

  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    setIsLogin(location.pathname !== '/register');
  }, [location.pathname]);

  const switchForm = (loginMode) => {
    setSuccessMessage('');
    setIsLogin(loginMode);

    navigate(loginMode ? '/login' : '/register', {
      replace: true,
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-background" />

      <motion.div
        className="auth-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="auth-brand">
          <img
            src="/assesspeak-logo.png"
            alt="AssessPeak"
          />
          <p>Learn. Practice. Excel.</p>
        </div>

        <div className="auth-card">
          <div className="auth-heading">
            <span className="auth-eyebrow">
              {isLogin ? 'WELCOME BACK' : 'GET STARTED'}
            </span>

            <h1>
              {isLogin
                ? 'Welcome to AssessPeak'
                : 'Create your account'}
            </h1>

            <p>
              {isLogin
                ? 'Sign in to continue your learning journey.'
                : 'Join AssessPeak and take your learning further.'}
            </p>
          </div>

          {successMessage && (
            <div className="auth-success">
              {successMessage}
            </div>
          )}

          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
              >
                <Login
                  onSwitch={() => switchForm(false)}
                />
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.2 }}
              >
                <Signup
                  onSwitch={() => switchForm(true)}
                  onSuccess={(message) => {
                    setSuccessMessage(message);
                    switchForm(true);
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="auth-footer">
          © {new Date().getFullYear()} AssessPeak.
          All rights reserved.
        </p>
      </motion.div>
    </div>
  );
}

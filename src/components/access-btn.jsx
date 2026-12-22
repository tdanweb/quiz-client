import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UserCheck, 
  ShieldCheck, 
  ArrowRight, 
  LayoutDashboard, 
  Sparkles 
} from 'lucide-react';
// If using React Router, uncomment the line below and replace `window.location.href` with `navigate`
import { useNavigate } from 'react-router-dom';

const PortalAccessCard = () => {
  const [authState, setAuthState] = useState({
    hasUserAccess: false,
    hasOwnerAccess: false,
    ownerName: '',
    isLoaded: false,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const checkAuthTokens = () => {
      try {
        const userToken = localStorage.getItem('userToken');
        const ownerToken = localStorage.getItem('ownerToken');
        const rawOwnerData = localStorage.getItem('ownerData');

        let parsedOwnerData = null;
        if (rawOwnerData) {
          try {
            parsedOwnerData = JSON.parse(rawOwnerData);
          } catch {
            // Fallback in case ownerData is stored as a plain string
            parsedOwnerData = rawOwnerData;
          }
        }

        // Check conditions based on your requirements:
        // 1. User portal requires userToken OR (ownerToken + ownerData)
        const canAccessUserPortal = Boolean(
          (userToken && userToken.trim() !== '') || 
          (ownerToken && ownerToken.trim() !== '' && parsedOwnerData)
        );

        // 2. Owner/Admin portal strictly requires BOTH ownerToken and ownerData
        const canAccessOwnerPortal = Boolean(
          ownerToken && ownerToken.trim() !== '' && parsedOwnerData
        );

        setAuthState({
          hasUserAccess: canAccessUserPortal,
          hasOwnerAccess: canAccessOwnerPortal,
          ownerName: parsedOwnerData?.name || parsedOwnerData?.businessName || 'Admin',
          isLoaded: true,
        });
      } catch (error) {
        console.error('Error reading auth tokens from localStorage:', error);
        setAuthState((prev) => ({ ...prev, isLoaded: true }));
      }
    };

    checkAuthTokens();

    // Optional: Listen for storage changes across tabs
    window.addEventListener('storage', checkAuthTokens);
    return () => window.removeEventListener('storage', checkAuthTokens);
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
    window.location.href = path;
  };

  // Do not render anything if not loaded yet or if neither access condition is met
  if (!authState.isLoaded || (!authState.hasUserAccess && !authState.hasOwnerAccess)) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-xl mx-auto my-6"
      >
        <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/90 backdrop-blur-md p-6 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-none">
          
          {/* Subtle decorative background glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />

          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                <LayoutDashboard className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    Active Session Detected
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="h-3 w-3" /> Ready
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  Jump right back into your AssessPeak workspace.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Buttons Container */}
          <div className="flex flex-col sm:flex-row gap-3">
            
            {/* 1. User Portal Button */}
            {authState.hasUserAccess && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleNavigate('/assesspeak-user-portal')}
                className="group flex-1 flex items-center justify-between gap-3 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                <span className="flex items-center gap-2.5">
                  <UserCheck className="h-4 w-4 text-indigo-200" />
                  <span>User Portal</span>
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            )}

            {/* 2. Owner / Admin Portal Button */}
            {authState.hasOwnerAccess && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleNavigate('/assesspeak-admin-account')}
                className="group flex-1 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
              >
                <span className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-amber-400" />
                  <span>Admin Account</span>
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>
            )}

          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PortalAccessCard;
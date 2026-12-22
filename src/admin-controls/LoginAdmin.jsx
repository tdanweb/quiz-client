
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { mainAPI } from "../api";

import {
  FaLock,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaShieldAlt,
  FaArrowRight,
  FaCheckCircle,
  FaTimesCircle,
  FaUserShield,
  FaSpinner
} from "react-icons/fa";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState(null);

  // Check for an existing admin session.
  useEffect(() => {
    const token = localStorage.getItem("assesspeak-admin-token");

    if (token) {
      // Token presence alone does not establish validity.
      // AdminOnlyAccount will verify authorization.
      navigate("/assesspeak-admin-account", {
        replace: true
      });
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));

    if (popup?.type === "error") {
      setPopup(null);
    }
  };

  const showPopup = (type, message) => {
    setPopup({ type, message });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!form.email.trim() || !form.password) {
      showPopup(
        "error",
        "Please enter your email and password."
      );
      return;
    }

    setLoading(true);
    setPopup(null);

    try {
      const response = await axios.post(
        `${mainAPI}/api/auth/admin/login`,
        {
          email: form.email.trim().toLowerCase(),
          password: form.password
        }
      );

      const data = response.data;

      if (!data.success || !data.token) {
        throw new Error(
          data.message || "Authentication failed."
        );
      }

      // Store admin authentication token.
      localStorage.setItem(
        "assesspeak-admin-token",
        data.token
      );

      // Store administrator profile.
      localStorage.setItem(
        "assesspeak-owner-data",
        JSON.stringify(data.owner)
      );

      showPopup(
        "success",
        data.message || "Administrator login successful."
      );

      // Redirect after successful popup.
      setTimeout(() => {
        navigate("/assesspeak-admin-account", {
          replace: true
        });
      }, 1600);

    } catch (err) {
      console.error("Admin Login Error:", err);

      const message =
        err.response?.data?.message ||
        err.message ||
        "Unable to complete login. Please try again.";

      showPopup("error", message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070D1C] flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* Background decoration */}
      <div className="absolute w-80 h-80 bg-indigo-600/20 blur-[120px] rounded-full -top-20 -left-20" />

      <div className="absolute w-80 h-80 bg-cyan-500/10 blur-[120px] rounded-full -bottom-20 -right-20" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >

        {/* Branding */}
        <div className="text-center mb-8">

          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/30"
          >
            <FaUserShield className="text-white text-3xl" />
          </motion.div>

          <h1 className="text-3xl font-black text-white tracking-tight">
            Assess<span className="text-cyan-400">Peak</span>
          </h1>

          <p className="text-slate-400 text-sm mt-2">
            Administrative Control Centre
          </p>

        </div>

        {/* Login card */}
        <div className="bg-[#101A30]/90 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">

          <div className="mb-7">

            <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-[2px] mb-3">
              <FaShieldAlt />
              Secure Administrator Access
            </div>

            <h2 className="text-2xl font-bold text-white">
              Admin Login
            </h2>

            <p className="text-slate-400 text-sm mt-2">
              Sign in to access your administrative dashboard.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm text-slate-300 font-medium mb-2">
                Administrator Email
              </label>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="admin@example.com"
                  autoComplete="username"
                  required
                  disabled={loading}
                  className="w-full bg-[#080F20] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder:text-slate-600 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm text-slate-300 font-medium mb-2">
                Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={loading}
                  className="w-full bg-[#080F20] border border-white/10 rounded-xl py-3.5 pl-11 pr-12 text-white placeholder:text-slate-600 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Login button */}
            <motion.button
              whileHover={{ scale: loading ? 1 : 1.015 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
              disabled={loading}
              type="submit"
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 disabled:opacity-60 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-600/20 transition"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  Sign In Securely
                  <FaArrowRight />
                </>
              )}
            </motion.button>

          </form>

          {/* Create account */}
          <div className="mt-7 pt-6 border-t border-white/10 text-center">

            <p className="text-sm text-slate-400 mb-3">
              New to AssessPeak administration?
            </p>

            <button
              type="button"
              onClick={() => navigate("/admin-setup")}
              className="text-cyan-400 hover:text-cyan-300 font-semibold text-sm transition"
            >
              Create New Account →
            </button>

          </div>

        </div>

        <p className="text-center text-slate-600 text-xs mt-7">
          <FaLock className="inline mr-1" />
          Protected Administrative Gateway
        </p>

        <p className="text-center text-slate-700 text-xs mt-2">
          © {new Date().getFullYear()} AssessPeak. All rights reserved.
        </p>

      </motion.div>

      {/* Authentication popup */}
      <AnimatePresence>
        {popup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050B18]/85 backdrop-blur-sm flex items-center justify-center px-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 180 }}
              className="bg-[#111D34] border border-white/10 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl"
            >

              {popup.type === "success" ? (
                <>
                  <FaCheckCircle className="text-emerald-400 text-5xl mx-auto mb-5" />

                  <h2 className="text-xl font-black text-white">
                    ACCESS GRANTED
                  </h2>

                  <p className="text-slate-400 text-sm mt-3 leading-6">
                    {popup.message}
                    <br />
                    Preparing your control centre...
                  </p>
                </>
              ) : (
                <>
                  <FaTimesCircle className="text-red-400 text-5xl mx-auto mb-5" />

                  <h2 className="text-xl font-black text-white">
                    ACCESS DENIED
                  </h2>

                  <p className="text-slate-400 text-sm mt-3 leading-6">
                    {popup.message}
                  </p>

                  <button
                    type="button"
                    onClick={() => setPopup(null)}
                    className="mt-6 px-7 py-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 font-semibold text-sm hover:bg-red-500/20 transition"
                  >
                    Try Again
                  </button>
                </>
              )}

              {popup.type === "success" && (
                <div className="mt-6 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, ease: "linear" }}
                    className="h-full bg-emerald-400 rounded-full"
                  />
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
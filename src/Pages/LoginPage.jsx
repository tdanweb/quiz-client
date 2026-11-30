
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaPhone,
  FaGraduationCap,
  FaBookOpen,
  FaCamera,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaCheckCircle,
  FaChalkboardTeacher,
  FaUserGraduate,
  FaShieldAlt,
  FaTimes,
} from 'react-icons/fa';

const educationCategories = [
  'Junior School',
  'Senior (SSCE)',
  'UTME',
  'A-Level',
  'University',
];

const examOptions = [
  'Junior School Examination',
  'WAEC',
  'NECO',
  'NABTEB',
  'JAMB UTME',
  'Cambridge A-Level',
  'University Examination',
  'Other',
];

const initialForm = {
  fullname: '',
  email: '',
  password: '',
  phone: '',
  accountType: 'Exam Candidate',
  category: '',
  examRegistered: '',
  passport: null,
};

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(
    location.pathname !== '/register'
  );

  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setIsLogin(location.pathname !== '/register');
  }, [location.pathname]);

  const toggleMode = () => {
    setError('');
    const nextMode = !isLogin;
    setIsLogin(nextMode);
    navigate(nextMode ? '/login' : '/register');
  };

  const updateField = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'accountType'
        ? { category: '', examRegistered: '' }
        : {}),
    }));
  };

  const handlePassport = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Passport image must not exceed 2MB.');
      return;
    }

    setError('');
    setForm((prev) => ({ ...prev, passport: file }));

    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData();

      if (!isLogin) {
        Object.entries(form).forEach(([key, value]) => {
          if (value !== null && value !== '') {
            formData.append(key, value);
          }
        });
      } else {
        formData.append('email', form.email);
        formData.append('password', form.password);
      }

      // Connect your existing login/register API here.
      // Send formData for registration to support passport uploads.
      // Send JSON or FormData according to your backend contract.

      console.log(
        isLogin ? 'Login credentials' : 'Registration data',
        isLogin
          ? { email: form.email, password: form.password }
          : formData
      );

    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const isCandidate = form.accountType === 'Exam Candidate';

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080D19] px-4 py-10 text-slate-100 sm:px-6">

      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-indigo-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#10182A]/95 shadow-2xl shadow-black/40"
      >

        <div className="grid lg:grid-cols-2">

          {/* Left branding panel */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#172554] via-[#111D3B] to-[#10182A] p-12 lg:flex">

            <div className="absolute -right-20 top-32 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />

            <div className="relative z-10">
              <img
                src="/images/logo-second.png"
                alt="AssessPeak Logo"
                className="mb-8 h-16 w-16 object-contain"
              />

              <h1 className="font-['Plus_Jakarta_Sans'] text-4xl font-extrabold leading-tight">
                Assess smarter.
                <span className="mt-2 block text-indigo-300">
                  Achieve more.
                </span>
              </h1>

              <p className="mt-6 max-w-sm leading-8 text-slate-300">
                Your journey to academic excellence starts here.
                Practise, assess your progress, and reach your
                educational goals with AssessPeak.
              </p>

              <div className="mt-10 space-y-5">
                {[
                  [FaGraduationCap, 'Prepare for your examinations'],
                  [FaBookOpen, 'Access structured assessments'],
                  [FaShieldAlt, 'Track your learning progress'],
                ].map(([Icon, label]) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-400/15 text-indigo-300">
                      <Icon />
                    </div>
                    <span className="text-sm font-medium text-slate-200">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 border-t border-white/10 pt-6">
              <p className="text-xs tracking-wide text-slate-500">
                ASSESSPEAK
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Assess. Learn. Excel.
              </p>
            </div>
          </div>

          {/* Authentication panel */}
          <div className="px-5 py-9 sm:px-10 sm:py-12 lg:px-12">

            {/* Mobile branding */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <img
                src="/images/logo-second.png"
                alt="AssessPeak"
                className="h-12 w-12 object-contain"
              />
              <div>
                <h2 className="text-xl font-extrabold">
                  Assess<span className="text-indigo-400">Peak</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Assess. Learn. Excel.
                </p>
              </div>
            </div>

            <div className="mb-8">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-bold text-indigo-300">
                <FaGraduationCap />
                YOUR LEARNING JOURNEY
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={isLogin ? 'login-heading' : 'register-heading'}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-3xl font-extrabold tracking-tight">
                    {isLogin ? 'Welcome back!' : 'Create your account'}
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {isLogin
                      ? 'Log in to continue your learning journey.'
                      : 'Join AssessPeak and take your learning to the next level.'}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mode switch */}
            <div className="mb-7 grid grid-cols-2 rounded-xl border border-white/10 bg-[#080F1E] p-1">
              <button
                type="button"
                onClick={() => !isLogin && toggleMode()}
                className={`rounded-lg py-3 text-sm font-bold transition ${
                  isLogin
                    ? 'bg-indigo-500 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Login
              </button>

              <button
                type="button"
                onClick={() => isLogin && toggleMode()}
                className={`rounded-lg py-3 text-sm font-bold transition ${
                  !isLogin
                    ? 'bg-indigo-500 text-white shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <AnimatePresence mode="wait" initial={false}>
                {!isLogin && (
                  <motion.div
                    key="registration-fields"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4 overflow-hidden"
                  >

                    {/* Full name */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-300">
                        Full Name
                      </label>
                      <div className="relative">
                        <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          required
                          name="fullname"
                          value={form.fullname}
                          onChange={updateField}
                          placeholder="Enter your full name"
                          className="auth-input"
                        />
                      </div>
                    </div>

                    {/* Account type */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-300">
                        I am registering as
                      </label>

                      <div className="grid grid-cols-2 gap-3">
                        {[
                          ['Exam Candidate', FaUserGraduate],
                          ['Teacher', FaChalkboardTeacher],
                        ].map(([type, Icon]) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                accountType: type,
                                category: '',
                                examRegistered: '',
                              }))
                            }
                            className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-bold transition ${
                              form.accountType === type
                                ? 'border-indigo-400 bg-indigo-500/15 text-indigo-300'
                                : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20'
                            }`}
                          >
                            <Icon />
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Candidate-only fields */}
                    {isCandidate && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-4"
                      >
                        <div>
                          <label className="mb-2 block text-sm font-semibold text-slate-300">
                            Education / Exam Category
                          </label>
                          <div className="relative">
                            <FaGraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                            <select
                              required
                              name="category"
                              value={form.category}
                              onChange={updateField}
                              className="auth-input appearance-none"
                            >
                              <option value="">Select your category</option>
                              {educationCategories.map((item) => (
                                <option key={item} value={item}>
                                  {item}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-semibold text-slate-300">
                            Examination Registered For
                          </label>
                          <div className="relative">
                            <FaBookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                            <select
                              required
                              name="examRegistered"
                              value={form.examRegistered}
                              onChange={updateField}
                              className="auth-input appearance-none"
                            >
                              <option value="">Select examination</option>
                              {examOptions.map((item) => (
                                <option key={item} value={item}>
                                  {item}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Phone */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-300">
                        Phone Number <span className="text-slate-500">(Optional)</span>
                      </label>
                      <div className="relative">
                        <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={updateField}
                          placeholder="Enter phone number"
                          className="auth-input"
                        />
                      </div>
                    </div>

                    {/* Passport */}
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-300">
                        Passport Photograph
                        <span className="ml-1 text-slate-500">(Optional)</span>
                      </label>

                      <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-4 transition hover:border-indigo-400/60 hover:bg-indigo-500/5">
                        {preview ? (
                          <img
                            src={preview}
                            alt="Passport preview"
                            className="h-14 w-14 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500/15 text-xl text-indigo-300">
                            <FaCamera />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-slate-200">
                            {form.passport
                              ? form.passport.name
                              : 'Upload passport'}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            JPG, PNG or WEBP · Max 2MB
                          </p>
                        </div>

                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePassport}
                          className="hidden"
                        />
                      </label>

                      {preview && (
                        <button
                          type="button"
                          onClick={() => {
                            URL.revokeObjectURL(preview);
                            setPreview(null);
                            setForm((prev) => ({
                              ...prev,
                              passport: null,
                            }));
                          }}
                          className="mt-2 flex items-center gap-2 text-xs text-red-400"
                        >
                          <FaTimes /> Remove image
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Email Address
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    className="auth-input"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Password
                </label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    required
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={updateField}
                    minLength={6}
                    placeholder="Enter your password"
                    className="auth-input pr-12"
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

              {error && (
                <div className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                disabled={loading}
                type="submit"
                className="mt-3 flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-500 py-4 font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? 'Please wait...'
                  : isLogin
                    ? 'Login to AssessPeak'
                    : 'Create Account'}

                {!loading && <FaArrowRight />}
              </motion.button>

            </form>

            <div className="mt-7 text-center">
              <p className="text-sm text-slate-400">
                {isLogin
                  ? "Don't have an account?"
                  : 'Already have an account?'}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="ml-2 font-bold text-indigo-400 transition hover:text-indigo-300"
                >
                  {isLogin ? 'Sign up' : 'Login'}
                </button>
              </p>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 border-t border-white/10 pt-6 text-xs text-slate-500">
              <FaShieldAlt className="text-emerald-400" />
              Your information is protected.
            </div>

          </div>
        </div>
      </motion.div>

      <style>{`
        .auth-input {
          width: 100%;
          border: 1px solid rgba(255,255,255,0.10);
          background: rgba(255,255,255,0.025);
          border-radius: 12px;
          padding: 14px 14px 14px 44px;
          color: white;
          font-size: 14px;
          outline: none;
          transition: all 0.2s ease;
        }

        .auth-input:focus {
          border-color: rgba(129,140,248,0.8);
          background: rgba(99,102,241,0.06);
          box-shadow: 0 0 0 3px rgba(99,102,241,0.08);
        }

        .auth-input::placeholder {
          color: #64748b;
        }

        .auth-input option {
          background: #10182A;
          color: white;
        }
      `}</style>
    </main>
  );
}
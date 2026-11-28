import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FaArrowRight,
  FaBookOpen,
  FaCheckCircle,
  FaChevronRight,
  FaGraduationCap,
  FaUsers,
  FaLayerGroup,
  FaChartLine,
  FaClipboardCheck,
  FaRocket,
  FaRegClock,
  FaStar,
} from 'react-icons/fa'


import { useEffect, useState } from 'react';
import { CheckCircle2, LoaderCircle, WifiOff } from 'lucide-react';

import api, { mainAPI } from '../api.js'; // Adjust path to your Axios instance
import axios from 'axios';


const features = [
  {
    icon: <FaClipboardCheck />,
    title: 'CBT Practice',
    description:
      'Prepare with timed, computer-based practice tests designed to help you build confidence.',
  },
  {
    icon: <FaUsers />,
    title: 'Learn with Friends',
    description:
      'Connect with friends, practise together, compare progress, and motivate one another.',
  },
  {
    icon: <FaChartLine />,
    title: 'Track Your Progress',
    description:
      'Review your performance, identify weak areas, and focus your revision where it matters.',
  },
]

//mimick loading effect and checks

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B1018] text-slate-100">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1020]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo-second.png"
              alt="AssessPeak"
              className="h-10 w-10 object-contain"
            />
            <span className="font-['Plus_Jakarta_Sans'] text-xl font-extrabold tracking-tight">
              Assess<span className="text-indigo-400">Peak</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#students" className="transition hover:text-white">
              For Students
            </a>
            <a href="#educators" className="transition hover:text-white">
              For Educators
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/5 sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              to="/admin-setup"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400"
            >
              Get started <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </nav>
      </header>

      <WelcomeMessage />


      {/* Hero */}
      <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
        <div className="absolute left-1/2 top-0 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
              <FaGraduationCap />
              Your next level starts here
            </div>

            <h1 className="max-w-2xl font-['Plus_Jakarta_Sans'] text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Assess smarter.
              <span className="mt-2 block bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
                Achieve more.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Whether you are preparing for an important exam or helping
              students succeed, AssessPeak gives you the tools to practise,
              improve, and excel.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-500 px-6 py-4 font-bold text-white shadow-xl shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-400"
              >
                Start practising <FaArrowRight />
              </Link>
              <a
                href="#educators"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 px-6 py-4 font-semibold text-slate-200 transition hover:bg-white/5"
              >
                For educators <FaChevronRight className="text-xs" />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400" /> Flexible practice
              </span>
              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-400" /> Performance review
              </span>
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 to-cyan-400/10 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#11182D] p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Practice session
                  </p>
                  <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-lg font-bold">
                    Mathematics CBT
                  </h2>
                </div>
                <span className="rounded-xl bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-300">
                  Practice mode
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-slate-400">Sample question</span>
                <span className="font-mono text-sm text-indigo-300">01 / 40</span>
              </div>

              <p className="mt-4 text-lg font-semibold leading-8 text-white">
                If 3x + 5 = 20, what is the value of x?
              </p>

              <div className="mt-5 space-y-3">
                {['3', '5', '7', '10'].map((answer, index) => (
                  <div
                    key={answer}
                    className={`flex items-center gap-3 rounded-xl border p-3.5 text-sm ${
                      index === 1
                        ? 'border-indigo-400/60 bg-indigo-500/15 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-300'
                    }`}
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 font-mono text-xs">
                      {String.fromCharCode(65 + index)}
                    </span>
                    {answer}
                    {index === 1 && (
                      <FaCheckCircle className="ml-auto text-indigo-300" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="flex items-center gap-2 text-sm text-slate-400">
                  <FaRegClock /> Timed practice
                </span>
                <span className="flex items-center gap-2 text-sm font-semibold text-indigo-300">
                  Keep improving <FaArrowRight />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Student banner */}
      <section id="students" className="px-5 py-8 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-cyan-300/15 bg-gradient-to-br from-[#14254A] via-[#172554] to-[#12313F] p-7 sm:p-12">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-200">
                <FaRocket /> 2027 UTME preparation
              </span>

              <h2 className="mt-5 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-tight sm:text-4xl">
                Preparing for UTME 2027?
                <span className="mt-2 block text-cyan-200">
                  Make every practice count.
                </span>
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-300">
                Use AssessPeak to sharpen your skills with CBT-style practice,
                revise at your own pace, challenge yourself, and connect with
                friends as you work towards your target score.
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-slate-200">
                {['CBT-style practice', 'Study with friends', 'Review your answers'].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-2"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <Link
              to="/admin-setup"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-cyan-300 px-6 py-4 font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-200"
            >
              Prepare with AssessPeak <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">
              Learn your way
            </p>
            <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold sm:text-4xl">
              More than just practice tests
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              Build better study habits, learn from every attempt, and make
              steady progress towards your goals.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="rounded-2xl border border-white/10 bg-[#11182D] p-7 transition hover:border-indigo-400/40 hover:bg-[#141D35]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 text-xl text-indigo-300">
                  {feature.icon}
                </div>
                <h3 className="mt-6 font-['Plus_Jakarta_Sans'] text-xl font-bold">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-400">
                  {feature.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Educator banner */}
      <section id="educators" className="px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-indigo-400/20 bg-[#11182D]">
          <div className="grid lg:grid-cols-2">
            <div className="p-7 sm:p-12 lg:p-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-400/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-300">
                <FaBookOpen /> For teachers & educators
              </span>

              <h2 className="mt-5 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-tight sm:text-4xl">
                Your questions.
                <span className="mt-2 block text-indigo-300">
                  Your question bank.
                </span>
              </h2>

              <p className="mt-5 leading-7 text-slate-300">
                Set up your question bank, organise questions by subject or
                topic, and create and manage tests for your students in one
                place.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {[
                  'Build and organise your question bank',
                  'Create practice tests and assessments',
                  'Manage tests for your students',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <FaCheckCircle className="mt-1 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                to="/admin-setup"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-500 px-6 py-4 font-bold text-white transition hover:bg-indigo-400"
              >
                Set up your question bank <FaArrowRight />
              </Link>
            </div>

            <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500/15 to-cyan-400/10 p-8 sm:p-12">
              <div className="absolute h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl" />

              <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-[#0B1020]/90 p-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                      <FaLayerGroup />
                    </div>
                    <div>
                      <p className="font-semibold">My Question Bank</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Sample dashboard preview
                      </p>
                    </div>
                  </div>
                  <FaStar className="text-amber-300" />
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    ['Mathematics', 'Practice questions'],
                    ['English Language', 'Revision questions'],
                    ['Physics', 'Topic assessments'],
                  ].map(([subject, subtitle]) => (
                    <div
                      key={subject}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                    >
                      <div className="h-9 w-1 rounded-full bg-indigo-400" />
                      <div>
                        <p className="text-sm font-semibold">{subject}</p>
                        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
                      </div>
                      <FaChevronRight className="ml-auto text-xs text-slate-500" />
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-400/10 p-3 text-xs font-medium text-emerald-300">
                  <FaCheckCircle /> Organise. Assess. Improve.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-300">
            Your next step starts today
          </p>
          <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold sm:text-5xl">
            Ready to reach your peak?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
            Start practising for your next exam or create a question bank for
            your students. Make every assessment an opportunity to improve.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-500 px-7 py-4 font-bold text-white transition hover:bg-indigo-400"
            >
              Get started free <FaArrowRight />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 px-7 py-4 font-semibold text-slate-200 transition hover:bg-white/5"
            >
              Welcome back? Log in
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#080C18] px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/logo-second.png"
                alt=""
                className="h-9 w-9 object-contain"
              />
              <span className="font-['Plus_Jakarta_Sans'] text-lg font-extrabold">
                Assess<span className="text-indigo-400">Peak</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-slate-500">
              Assess. Learn. Excel.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#students" className="transition hover:text-white">
              Students
            </a>
            <a href="#educators" className="transition hover:text-white">
              Educators
            </a>
            <Link to="/login" className="transition hover:text-white">
              Log in
            </Link>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} AssessPeak. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}


const WelcomeMessage = () => {
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await axios.get(
          `${mainAPI}/api/health`,
          { timeout: 15000 }
        );

        const data = response.data;

        if (data.success) {
          setMessage(data.message || 'Server connected successfully.');
          setConnected(true);
        } else {
          throw new Error(data.message || 'Connection unsuccessful');
        }

      } catch (error) {
        console.error(
          'Backend connection failed:',
          error.response?.data || error.message
        );

        setMessage(
          error.response?.data?.message ||
          error.message ||
          'Unable to connect to AssessPeak server.'
        );

        setConnected(false);

      } finally {
        setLoading(false);
      }
    };

    checkConnection();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      {loading ? (
        <>
          <LoaderCircle className="animate-spin text-blue-600" size={22} />
          <p className="text-sm text-slate-500">
            Connecting to AssessPeak...
          </p>
        </>
      ) : (
        <>
          {connected ? (
            <CheckCircle2 className="shrink-0 text-green-600" size={22} />
          ) : (
            <WifiOff className="shrink-0 text-red-500" size={22} />
          )}

          <div>
            <p className="text-sm font-semibold text-slate-800">
              {connected ? 'Welcome!' : 'Connection Error'}
            </p>
            <p className="text-sm text-slate-500">{message}</p>
          </div>
        </>
      )}
    </motion.div>
  );
};
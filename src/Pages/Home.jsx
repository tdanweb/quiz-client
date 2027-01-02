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
import React, { useEffect, useState } from 'react';
import { CheckCircle2, LoaderCircle, WifiOff } from 'lucide-react';

import api, { mainAPI } from '../api.js'; // Adjust path to your Axios instance
import axios from 'axios';
import HomeHeaderCards from '../components/home-header-card.jsx';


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
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo-second.png"
              alt="AssessPeak"
              className="h-10 w-10 object-contain"
            />
            <span className="font-['Plus_Jakarta_Sans'] text-xl font-extrabold tracking-tight text-slate-900">
              Assess<span className="text-indigo-600">Peak</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-indigo-600">
              Features
            </a>
            <a href="#students" className="transition hover:text-indigo-600">
              For Students
            </a>
            <a href="#educators" className="transition hover:text-indigo-600">
              For Educators
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              to="/admin-setup"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-500"
            >
              Get started <FaArrowRight className="text-xs" />
            </Link>

            <Link
              to="/site-controls/header-cards"
              className="inline-flex items-center gap-2 rounded-xl bg-purple-800 px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-500"
            >
              Admin Cards <FaArrowRight className="text-xs" />
            </Link>
          </div>
        </nav>
      </header>

      
      {/*Heading Card Here - initial Load Message - 18sec max */}
      <HomeHeaderCards/>

      <ActiveSessionCards />

      {/* Hero */}
      <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
        <div className="absolute left-1/2 top-0 -z-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-200/50 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <FaGraduationCap />
              Your next level starts here
            </div>

            <h1 className="max-w-2xl font-['Plus_Jakarta_Sans'] text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Assess smarter.
              <span className="mt-2 block bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                Achieve more.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Whether you are preparing for an important exam or helping
              students succeed, AssessPeak gives you the tools to practise,
              improve, and excel.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-500"
              >
                Start practising <FaArrowRight />
              </Link>
              <a
                href="#educators"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-6 py-4 font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
              >
                For educators <FaChevronRight className="text-xs" />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-600" /> Flexible practice
              </span>
              <span className="flex items-center gap-2">
                <FaCheckCircle className="text-emerald-600" /> Performance review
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
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-indigo-200/60 to-cyan-200/40 blur-2xl" />

            <div className="relative rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Practice session
                  </p>
                  <h2 className="mt-1 font-['Plus_Jakarta_Sans'] text-lg font-bold text-slate-900">
                    Mathematics CBT
                  </h2>
                </div>
                <span className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
                  Practice mode
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm text-slate-500">Sample question</span>
                <span className="font-mono text-sm font-semibold text-indigo-600">01 / 40</span>
              </div>

              <p className="mt-4 text-lg font-semibold leading-8 text-slate-900">
                If 3x + 5 = 20, what is the value of x?
              </p>

              <div className="mt-5 space-y-3">
                {['3', '5', '7', '10'].map((answer, index) => (
                  <div
                    key={answer}
                    className={`flex items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
                      index === 1
                        ? 'border-indigo-500/60 bg-indigo-50/80 font-medium text-indigo-950'
                        : 'border-slate-200 bg-slate-50/60 text-slate-700'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-semibold ${
                        index === 1
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white text-slate-500 ring-1 ring-inset ring-slate-200'
                      }`}
                    >
                      {String.fromCharCode(65 + index)}
                    </span>
                    {answer}
                    {index === 1 && (
                      <FaCheckCircle className="ml-auto text-indigo-600" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="flex items-center gap-2 text-sm text-slate-500">
                  <FaRegClock /> Timed practice
                </span>
                <span className="flex items-center gap-2 text-sm font-semibold text-indigo-600">
                  Keep improving <FaArrowRight />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Student banner */}
      <section id="students" className="px-5 py-8 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-cyan-200/80 bg-gradient-to-br from-sky-50 via-indigo-50/70 to-cyan-50 p-7 shadow-sm sm:p-12">
          <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-cyan-300/30 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-cyan-700 shadow-sm">
                <FaRocket /> 2027 UTME preparation
              </span>

              <h2 className="mt-5 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                Preparing for UTME 2027?
                <span className="mt-2 block text-cyan-700">
                  Make every practice count.
                </span>
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                Use AssessPeak to sharpen your skills with CBT-style practice,
                revise at your own pace, challenge yourself, and connect with
                friends as you work towards your target score.
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                {['CBT-style practice', 'Study with friends', 'Review your answers'].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-2 shadow-sm"
                    >
                      {item}
                    </span>
                  ),
                )}
              </div>
            </div>

            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-cyan-600 px-6 py-4 font-bold text-white shadow-lg shadow-cyan-600/20 transition hover:-translate-y-0.5 hover:bg-cyan-500"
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
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
              Learn your way
            </p>
            <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold text-slate-900 sm:text-4xl">
              More than just practice tests
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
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
                className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600 ring-1 ring-inset ring-indigo-600/10">
                  {feature.icon}
                </div>
                <h3 className="mt-6 font-['Plus_Jakarta_Sans'] text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Educator banner */}
      <section id="educators" className="px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
          <div className="grid lg:grid-cols-2">
            <div className="p-7 sm:p-12 lg:p-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
                <FaBookOpen /> For teachers & educators
              </span>

              <h2 className="mt-5 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                Your questions.
                <span className="mt-2 block text-indigo-600">
                  Your question bank.
                </span>
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                Set up your question bank, organise questions by subject or
                topic, and create and manage tests for your students in one
                place.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {[
                  'Build and organise your question bank',
                  'Create practice tests and assessments',
                  'Manage tests for your students',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <FaCheckCircle className="mt-1 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                to="/admin-setup"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-6 py-4 font-bold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-500"
              >
                Set up your question bank <FaArrowRight />
              </Link>
            </div>

            <div className="relative flex min-h-72 items-center justify-center overflow-hidden border-t border-slate-100 bg-gradient-to-br from-indigo-50 via-slate-50 to-cyan-50 p-8 sm:p-12 lg:border-l lg:border-t-0">
              <div className="absolute h-64 w-64 rounded-full bg-indigo-200/40 blur-3xl" />

              <div className="relative w-full max-w-sm rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/60">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <FaLayerGroup />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">My Question Bank</p>
                      <p className="mt-1 text-xs text-slate-500">
                        Sample dashboard preview
                      </p>
                    </div>
                  </div>
                  <FaStar className="text-amber-400" />
                </div>

                <div className="mt-5 space-y-3">
                  {[
                    ['Mathematics', 'Practice questions'],
                    ['English Language', 'Revision questions'],
                    ['Physics', 'Topic assessments'],
                  ].map(([subject, subtitle]) => (
                    <div
                      key={subject}
                      className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3"
                    >
                      <div className="h-9 w-1 rounded-full bg-indigo-600" />
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{subject}</p>
                        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
                      </div>
                      <FaChevronRight className="ml-auto text-xs text-slate-400" />
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-700">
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
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">
            Your next step starts today
          </p>
          <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-extrabold text-slate-900 sm:text-5xl">
            Ready to reach your peak?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
            Start practising for your next exam or create a question bank for
            your students. Make every assessment an opportunity to improve.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500"
            >
              Get started free <FaArrowRight />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
            >
              Welcome back? Log in
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/logo-second.png"
                alt=""
                className="h-9 w-9 object-contain"
              />
              <span className="font-['Plus_Jakarta_Sans'] text-lg font-extrabold text-slate-900">
                Assess<span className="text-indigo-600">Peak</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-slate-500">
              Assess. Learn. Excel.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
            <a href="#features" className="transition hover:text-indigo-600">
              Features
            </a>
            <a href="#students" className="transition hover:text-indigo-600">
              Students
            </a>
            <a href="#educators" className="transition hover:text-indigo-600">
              Educators
            </a>
            <Link to="/login" className="transition hover:text-indigo-600">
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
};

//active sessions cards
import {
  ShieldCheck,
  Users,
  UserRound,
  ArrowRight,
} from "lucide-react";

const ActiveSessionCards = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const detectSessions = async () => {
      const token = localStorage.getItem("assesspeak-user-token");

      if (!token) {
        setLoading(false);
        return;
      }

      const endpoints = [
        `${mainAPI}/api/user/active-sessions`,
        `${mainAPI}/api/admin/active-card`
      ];

      try {
        const results = await Promise.allSettled(
          endpoints.map((url) =>
            axios.get(url, {
              headers: {
                Authorization: `Bearer ${token}`
              }
            })
          )
        );

        const activeSessions = results
          .filter(
            (result) =>
              result.status === "fulfilled" &&
              result.value.data?.success === true
          )
          .map((result, index) => ({
            ...result.value.data,
            sessionType: index === 0 ? "user" : "admin"
          }));

        setSessions(activeSessions);

      } catch (error) {
        console.error("Session detection error:", error);
      } finally {
        setLoading(false);
      }
    };

    detectSessions();
  }, []);

  if (loading) {
    return (
      <div className="active-session-loading">
        <LoaderCircle className="animate-spin" size={20} />
        <span>Detecting active sessions...</span>
      </div>
    );
  }

  if (!sessions.length) return null;

  return (
    <div className="active-session-wrapper">

      <h3 className="active-session-heading">
        Continue where you left off
      </h3>

      <div className="active-session-list">

        {sessions.map((session, index) => {
          const user = session.user;

          return (
            <div
              className="active-session-card"
              key={session.sessionType}
            >

              <div className="active-session-avatar">
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.username}
                  />
                ) : (
                  <UserRound size={32} />
                )}
              </div>

              <div className="active-session-info">

                <div className="active-session-status">
                  <ShieldCheck size={15} />
                  <span>Active session detected</span>
                </div>

                <h4>{user.fullname || user.username}</h4>

                <p>@{user.username}</p>

                <p className="active-session-email">
                  {user.email}
                </p>

                <span className="active-session-role">
                  {session.sessionType === "admin"
                    ? "Channel Administrator"
                    : user.userCategory}
                </span>

              </div>

<button
  className="active-session-action"
  onClick={() => {
    window.location.href =
      session.sessionType === "admin"
        ? "/assesspeak-admin-channels"
        : "/assesspeak-user-account";
  }}
>
  Continue to Account
  <ArrowRight size={16} />
</button>

            </div>
          );
        })}

      </div>
    </div>
  );
};
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { mainAPI } from "../api";

import { motion, AnimatePresence } from "framer-motion";

import {
  ShieldCheck,
  ShieldAlert,
  LoaderCircle,
  LayoutDashboard,
  UserRound,
  BookOpen,
  ClipboardList,
  LogOut,
  ArrowRight,
} from "lucide-react";

const TOKEN_KEY = "assesspeak-user-token";
const USER_KEY = "assesspeak-user-data";

const api = `${mainAPI}/api/user/validate`;

// --------------------------------------------------
// USER HOME PAGE
// --------------------------------------------------

export default function UserHomePage({ user, onLogout }) {
  const displayName = user?.fullname || user?.username || "User";

  const dashboardItems = [
    {
      title: "My Dashboard",
      description: "Your personal learning overview.",
      icon: LayoutDashboard,
    },
    {
      title: "Question Banks",
      description: "Access your available question banks.",
      icon: BookOpen,
    },
    {
      title: "My Exams",
      description: "Manage and review your exam activities.",
      icon: ClipboardList,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* HEADER */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo-small.png"
              alt="AssessPeak"
              className="h-10 w-10 object-contain"
            />

            <div>
              <h1 className="font-extrabold tracking-tight text-slate-900">
                AssessPeak
              </h1>
              <p className="text-xs text-slate-500">
                Your learning space
              </p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={17} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        {/* WELCOME */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-900 p-7 text-white shadow-xl sm:p-10"
        >
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />
          <div className="absolute -bottom-24 right-1/3 h-48 w-48 rounded-full bg-indigo-400/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
              <ShieldCheck size={15} />
              Verified account
            </div>

            <p className="text-sm text-blue-200">
              Welcome back,
            </p>

            <h2 className="mt-1 text-3xl font-black sm:text-4xl">
              {displayName}!
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
              Your AssessPeak learning journey continues here.
              Stay consistent, practise regularly, and keep improving.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold capitalize">
                {user?.userCategory || "User"} Account
              </span>

              {user?.examRegistered && (
                <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold">
                  {user.examRegistered}
                </span>
              )}
            </div>
          </div>
        </motion.section>

        {/* ACCOUNT OVERVIEW */}
        <section className="mt-8">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Your Workspace
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Everything you need to get started.
              </p>
            </div>

            <LayoutDashboard className="text-blue-700" size={23} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dashboardItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Icon size={23} />
                  </div>

                  <h4 className="font-bold text-slate-900">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-bold text-blue-700">
                    Explore
                    <ArrowRight size={16} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* PROFILE SUMMARY */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-700">
              <UserRound size={21} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Account Information
              </h3>
              <p className="text-xs text-slate-500">
                Your registered account details
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-400">Full name</p>
              <p className="mt-1 font-semibold">
                {user?.fullname || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Email address</p>
              <p className="mt-1 break-all font-semibold">
                {user?.email || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Account category</p>
              <p className="mt-1 font-semibold capitalize">
                {user?.userCategory || "User"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">Account verification</p>
              <p className="mt-1 font-semibold text-green-600">
                {user?.isVerified ? "Verified" : "Not verified"}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}


// --------------------------------------------------
// USER VALIDATION COMPONENT
// --------------------------------------------------

export function ValidateUser() {
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    const isUserLoggedIn = async () => {
      try {
        setLoading(true);

        // 1. Check local authentication data
        const token = localStorage.getItem(TOKEN_KEY);
        const storedUser = localStorage.getItem(USER_KEY);

        if (!token || !storedUser) {
          throw new Error("You are not logged in. Please sign in.");
        }

        // Check that stored user data is valid JSON.
        JSON.parse(storedUser);

        // 2. Validate token with backend
        const response = await axios.get(api, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.data?.success || !response.data?.data?.user) {
          throw new Error("Unable to verify your account.");
        }

        const verifiedUser = response.data.data.user;

        if (!mounted) return;

        // 3. Use verified server data, not just localStorage data.
        localStorage.setItem(USER_KEY, JSON.stringify(verifiedUser));

        setUser(verifiedUser);
        setLoading(false);

      } catch (error) {
        console.error("User validation failed:", error);

        const status = error.response?.status;

        // Remove credentials only when the server rejects them.
        if (status === 401 || status === 403) {
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);
        }

        if (!mounted) return;

        setErrorMessage(
          error.response?.data?.message ||
          error.message ||
          "Something went wrong while validating your account."
        );

        setLoading(false);
      }
    };

    isUserLoggedIn();

    return () => {
      mounted = false;
    };
  }, []);

  const goToLogin = () => {
    navigate("/login", { replace: true });
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    navigate("/login", { replace: true });
  };

  // LOADING SCREEN
  if (loading) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-5 text-white">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-sm text-center"
        >
          <motion.img
            src="/logo-small.png"
            alt="AssessPeak Logo"
            className="mx-auto mb-8 h-20 w-20 object-contain"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <div className="mb-5 flex justify-center">
            <LoaderCircle
              size={34}
              className="animate-spin text-blue-300"
            />
          </div>

          <h2 className="text-xl font-extrabold">
            Verifying your account
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-300">
            Please wait while we securely validate your
            AssessPeak session and account permissions.
          </p>

          <div className="mx-auto mt-7 h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-blue-400"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          <p className="mt-8 text-xs tracking-widest text-slate-500">
            ASSESSPEAK • SECURE ACCESS
          </p>
        </motion.div>
      </div>
    );
  }

  // ERROR SCREEN
  if (errorMessage) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-5">
        <div className="absolute inset-0 bg-black/10" />

        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative z-10 w-full max-w-md rounded-3xl border border-white/10 bg-white p-8 text-center shadow-2xl"
          >
            <img
              src="/logo-small.png"
              alt="AssessPeak"
              className="mx-auto mb-5 h-14 w-14 object-contain"
            />

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
              <ShieldAlert size={32} />
            </div>

            <h2 className="text-xl font-extrabold text-slate-900">
              Access Validation Failed
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              {errorMessage}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Please sign in again to continue.
            </p>

            <button
              onClick={goToLogin}
              className="mt-7 w-full rounded-xl bg-blue-700 px-5 py-3.5 font-bold text-white transition hover:bg-blue-800 active:scale-[0.98]"
            >
              Okay, Go to Login
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // SUCCESS: SHOW USER DASHBOARD
  return <UserHomePage user={user} onLogout={handleLogout} />;
}


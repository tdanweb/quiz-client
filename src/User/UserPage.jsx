import axios from "axios";
import { mainAPI } from "../api";
const api = `${mainAPI}/api/user/validate`;

// --------------------------------------------------
// USER HOME PAGE
// --------------------------------------------------


import React, { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import {
  ShieldCheck,
  ShieldAlert,
  LoaderCircle,
  LayoutDashboard,
  FileText,
  PlusCircle,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

const TOKEN_KEY = "assesspeak-user-token";
const USER_KEY = "assesspeak-user-data";

export default function UserHomePage() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Initial user setup
  const user = JSON.parse(
    localStorage.getItem(USER_KEY) || "null"
  );

  const displayName =
    user?.fullname || user?.username || "Admin";

  const navigation = [
    {
      title: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
      end: true,
    },
    {
      title: "All Posts",
      path: "/admin/posts",
      icon: FileText,
    },
    {
      title: "Create Post",
      path: "/admin/posts/create",
      icon: PlusCircle,
    },
    {
      title: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      title: "Settings",
      path: "/admin/settings",
      icon: Settings,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    navigate("/login", { replace: true });
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        {/* LOGO */}
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-5">

          <img
            src="/assesspeak-logo.png"
            alt="AssessPeak"
            className="h-12 w-auto max-w-[175px] object-contain"
          />

          <button
            onClick={closeSidebar}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>

        </div>

        {/* USER PROFILE */}
        <div className="border-b border-slate-100 p-4">

          <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-700 font-bold uppercase text-white">
              {displayName.charAt(0)}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">
                {displayName}
              </p>

              <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-blue-700">
                <ShieldCheck size={13} />
                Administrator
              </p>
            </div>

          </div>

        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">

          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
            Workspace
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-blue-700 text-white shadow-md shadow-blue-700/20"
                      : "text-slate-600 hover:bg-slate-100 hover:text-blue-700"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      <Icon size={19} />
                      {item.title}
                    </span>

                    {isActive && (
                      <ChevronRight size={16} />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}

        </nav>

        {/* SIDEBAR FOOTER */}
        <div className="border-t border-slate-100 p-4">

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
          >
            <LogOut size={19} />
            Sign Out
          </button>

          <p className="mt-4 text-center text-[10px] text-slate-400">
            AssessPeak Admin Panel
          </p>

        </div>

      </aside>


      {/* MAIN CONTENT */}
      <div className="min-h-screen lg:pl-64">

        {/* HEADER */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">

          <div className="flex items-center gap-3">

            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                AssessPeak
              </p>

              <h1 className="text-sm font-extrabold text-slate-900 sm:text-base">
                Admin Workspace
              </h1>
            </div>

          </div>

          {/* HEADER USER */}
          <div className="flex items-center gap-3">

            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold text-slate-800">
                {displayName}
              </p>

              <p className="text-[11px] text-slate-400">
                Administrator
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold uppercase text-blue-700">
              {displayName.charAt(0)}
            </div>

          </div>

        </header>


        {/* NESTED PAGE CONTENT */}
        <main className="min-h-[calc(100vh-64px)] p-4 sm:p-6 lg:p-8">

          <Outlet />

        </main>

      </div>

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
           Loading, Please Wait..
          </h2>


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


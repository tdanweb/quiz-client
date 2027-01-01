import React, { useState, useEffect } from "react";

import {
  Outlet,
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import axios from "axios";
import { mainAPI } from "../api";

import {
  Menu,
  X,
  Home,
  Users,
  ClipboardList,
  Radio,
  Grid2X2,
  Bell,
  UserRound,
  Settings,
  LogOut,
  LoaderCircle,
  AlertCircle,
  ChevronDown,
  ShieldCheck,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import "./UserHomePage.css";

const TOKEN_KEY = "assesspeak-user-token";
const USER_KEY = "assesspeak-user-data";

const profileAPI = `${mainAPI}/api/user`;

const navItems = [
  {
    name: "Home / Feeds",
    short: "Home",
    path: "/user",
    icon: Home,
    end: true,
  },
  {
    name: "Connect",
    short: "Connect",
    path: "/user/connect",
    icon: Users,
  },
  {
    name: "Quiz",
    short: "Quiz",
    path: "/user/quiz",
    icon: ClipboardList,
  },
  {
    name: "Channel",
    short: "Channel",
    path: "/user/channel",
    icon: Radio,
  },
  {
    name: "More",
    short: "More",
    path: "/user/more",
    icon: Grid2X2,
  },
];

export default function UserHomePageII() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userData, setUserData] = useState(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Fetch authenticated user profile
  async function getUserDetails() {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem(TOKEN_KEY);

      const storedUser = JSON.parse(
        localStorage.getItem(USER_KEY) || "{}"
      );

      if (!token || !storedUser?.username) {
        navigate("/login");
        return;
      }

      const response = await axios.get(
        `${profileAPI}/${storedUser.username}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const fetchedUser =
        response.data?.user || response.data;

      setUserData(fetchedUser);

    } catch (err) {
      console.error("Profile fetch error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to fetch user details."
      );

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUserDetails();
  }, []);

  // Logout
  function handleLogout() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);

    navigate("/login", { replace: true });
  }

  const profileImage = userData?.profileImage;

  const displayName =
    userData?.fullname ||
    userData?.username ||
    "AssessPeak User";

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="user-dashboard">

      {/* HEADER */}
      <header className="user-header">

        <div className="header-left">

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <NavLink to="/user" className="brand-logo">
            <img
              src="/assesspeak-logo.png"
              alt="AssessPeak"
            />
          </NavLink>

        </div>

        {/* RIGHT HEADER ACTIONS */}
        <div className="header-actions">

          <button
            className="header-icon"
            aria-label="Notifications"
          >
            <Bell size={21} />
          </button>

          <div className="profile-wrapper">

            <button
              className="profile-trigger"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-label="Open profile"
            >

              {loading ? (
                <LoaderCircle
                  className="animate-spin"
                  size={22}
                />
              ) : profileImage ? (
                <img
                  src={profileImage}
                  alt="User profile"
                />
              ) : (
                <span className="profile-initials">
                  {initials}
                </span>
              )}

              <ChevronDown size={14} />

            </button>

            {/* PROFILE POPUP */}
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  className="profile-popup"
                  initial={{
                    opacity: 0,
                    y: -8,
                    scale: 0.96,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -8,
                    scale: 0.96,
                  }}
                  transition={{ duration: 0.18 }}
                >

                  {loading ? (
                    <div className="profile-loading">
                      <LoaderCircle className="animate-spin" />
                      <span>Loading profile...</span>
                    </div>

                  ) : error ? (

                    <div className="profile-error">
                      <AlertCircle size={20} />
                      <p>{error}</p>

                      <button onClick={getUserDetails}>
                        Retry
                      </button>
                    </div>

                  ) : (

                    <>
                      <div className="profile-info">

                        <div className="popup-avatar">

                          {profileImage ? (
                            <img
                              src={profileImage}
                              alt={displayName}
                            />
                          ) : (
                            initials
                          )}

                        </div>

                        <div className="profile-name">

                          <h3>{userData?.fullname}</h3>

                          <p>
                            @{userData?.username}
                          </p>

                          <span className="account-category">
                            {userData?.userCategory}
                          </span>

                        </div>

                      </div>

                      <div className="profile-details">

                        <div>
                          <span>Email Here: </span>
                          <strong>
                            {userData?.email || "Not provided"}
                          </strong>
                        </div>

                        <div>
                          <span>Phone</span>
                          <strong>
                            {userData?.phone || "Not provided"}
                          </strong>
                        </div>

                        <div>
                          <span>Account type</span>
                          <strong>
                            {userData?.accountType || "Student"}
                          </strong>
                        </div>

                        <div>
                          <span>Education level</span>
                          <strong>
                            {userData?.category || "Not specified"}
                          </strong>
                        </div>

                        <div>
                          <span>Verification</span>
                          <strong className={
                            userData?.isVerified
                              ? "verified"
                              : ""
                          }>
                            {userData?.isVerified
                              ? "Verified"
                              : "Not verified"}
                          </strong>
                        </div>

                      </div>

                      <button
                        className="edit-profile-btn"
                        onClick={() => {
                          setProfileOpen(false);
                          // Edit profile functionality later
                        }}
                      >
                        <Settings size={17} />
                        Edit Profile
                      </button>

                      <button
                        className="logout-btn"
                        onClick={handleLogout}
                      >
                        <LogOut size={17} />
                        Log Out
                      </button>

                    </>
                  )}

                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </header>

      {/* DASHBOARD BODY */}
      <div className="dashboard-layout">

        {/* DESKTOP SIDEBAR */}
        <aside className="desktop-sidebar">

          <div className="sidebar-label">
            MENU
          </div>

          <nav className="sidebar-nav">

            {navItems.map(item => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-item ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}

          </nav>

        </aside>

        {/* ROUTE CONTENT */}
        <main className="dashboard-content">

          <Outlet />

        </main>

      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="mobile-bottom-nav">

        {navItems.map(item => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `bottom-nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={22} strokeWidth={2} />

              <span>{item.short}</span>

            </NavLink>
          );
        })}

      </nav>

      {/* MOBILE SIDEBAR OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              className="mobile-menu-panel"
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              onClick={e => e.stopPropagation()}
            >

              <div className="mobile-menu-heading">
                <img
                  src="/assesspeak-logo.png"
                  alt="AssessPeak"
                />

                <button
                  onClick={() => setMenuOpen(false)}
                >
                  <X />
                </button>
              </div>

              <nav className="sidebar-nav">

                {navItems.map(item => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.end}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `nav-item ${isActive ? "active" : ""}`
                      }
                    >
                      <Icon size={20} />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}

              </nav>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

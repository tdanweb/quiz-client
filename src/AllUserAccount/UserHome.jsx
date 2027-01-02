import React, { useState, useEffect, useCallback, useRef } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Menu,
  X,
  Home,
  Users,
  ClipboardList,
  Radio,
  Grid2X2,
  Bell,
  Settings,
  LogOut,
  LoaderCircle,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { mainAPI } from "../api";
import "./UserHomePage.css";

const TOKEN_KEY = "assesspeak-user-token";
const USER_KEY = "assesspeak-user-data";
const BASE_PATH = "/assesspeak-user-account";
const PROFILE_API = `${mainAPI}/api/user`;

const NAV_ITEMS = [
  { name: "Home / Feeds", short: "Home", path: BASE_PATH, icon: Home, end: true },
  { name: "Connect", short: "Connect", path: `${BASE_PATH}/connect`, icon: Users },
  { name: "Quiz", short: "Quiz", path: `${BASE_PATH}/quiz`, icon: ClipboardList },
  { name: "Channel", short: "Channel", path: `${BASE_PATH}/channel`, icon: Radio },
  { name: "More", short: "More", path: `${BASE_PATH}/more`, icon: Grid2X2 },
];

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch {
    return null;
  }
}

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "AP";
  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function NavList({ items, onNavigate }) {
  return (
    <nav className="sidebar-nav">
      {items.map(({ name, path, icon: Icon, end }) => (
        <NavLink
          key={path}
          to={path}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <Icon size={20} />
          <span>{name}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default function UserHomePage() {
  const navigate = useNavigate();
  const profileRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userData, setUserData] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);


  const handleLogout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setProfileOpen(false);
    setMenuOpen(false);
    navigate("/login", { replace: true });
  }, [navigate]);


  const getUserDetails = useCallback(
    async (signal) => {
      const token = localStorage.getItem(TOKEN_KEY);
      const storedUser = readStoredUser();

      if (!token || !storedUser?.username) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        setLoading(true);
        setError("");

        const { data } = await axios.get(`${PROFILE_API}/${storedUser.username}`, {
          headers: { Authorization: `Bearer ${token}` },
          signal,
        });

        setUserData(data?.data?.user || data);
      } catch (err) {
        if (axios.isCancel(err)) return;

        const status = err.response?.status;
        if (status === 401 || status === 403) {
          handleLogout();
          return;
        }

        setError(err.response?.data?.message || "Failed to fetch user details.");
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [handleLogout, navigate]
  );

  useEffect(() => {
    const controller = new AbortController();
    getUserDetails(controller.signal);
    return () => controller.abort();
  }, [getUserDetails]);

  useEffect(() => {
    if (!profileOpen) return;

    function handleOutsideClick(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [profileOpen]);

  const displayName = userData?.fullname || userData?.username || "AssessPeak User";
  const initials = getInitials(displayName);
  const profileImage = userData?.profileImage;

  const profileFields = [
    { label: "Email", value: userData?.email || "Not provided" },
    { label: "Phone", value: userData?.phone || "Not provided" },
    { label: "Account type", value: userData?.accountType || "Student" },
    { label: "Education level", value: userData?.category || "Not specified" },
  ];

  return (
    <div className="user-dashboard">
      <header className="user-header">
        <div className="header-left">
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <NavLink to={BASE_PATH} end className="brand-logo">
            <img src="/assesspeak-logo.png" alt="AssessPeak" />
          </NavLink>
        </div>

        <div className="header-actions">
          <button type="button" className="header-icon" aria-label="Notifications">
            <Bell size={21} />
          </button>

          <div className="profile-wrapper" ref={profileRef}>
            <button
              type="button"
              className="profile-trigger"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-expanded={profileOpen}
              aria-label="Open profile"
            >
              {loading ? (
                <LoaderCircle className="animate-spin" size={22} />
              ) : profileImage ? (
                <img src={profileImage} alt={displayName} />
              ) : (
                <span className="profile-initials">{initials}</span>
              )}
              <ChevronDown size={14} />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  className="profile-popup"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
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
                      <button type="button" onClick={() => getUserDetails()}>
                        Retry
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="profile-info">
                        <div className="popup-avatar">
                          {profileImage ? (
                            <img src={profileImage} alt={displayName} />
                          ) : (
                            initials
                          )}
                        </div>
                        <div className="profile-name">
                          <h3>{displayName}</h3>
                          {userData?.username && <p>@{userData.username}</p>}
                          {userData?.userCategory && (
                            <span className="account-category">
                              {userData.userCategory}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="profile-details">
                        {profileFields.map(({ label, value }) => (
                          <div key={label}>
                            <span>{label}</span>
                            <strong>{value}</strong>
                          </div>
                        ))}
                        <div>
                          <span>Verification</span>
                          <strong className={userData?.isVerified ? "verified" : ""}>
                            {userData?.isVerified ? "Verified" : "Not verified"}
                          </strong>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="edit-profile-btn"
                        onClick={() => {
                          setProfileOpen(false);
                          navigate(`${BASE_PATH}/settings`);
                        }}
                      >
                        <Settings size={17} />
                        Edit Profile
                      </button>

                      <button
                        type="button"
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

      <div className="dashboard-layout">
        <aside className="desktop-sidebar">
          <div className="sidebar-label">MENU</div>
          <NavList items={NAV_ITEMS} />
        </aside>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>

      <nav className="mobile-bottom-nav">
        {NAV_ITEMS.map(({ short, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `bottom-nav-item ${isActive ? "active" : ""}`
            }
          >
            <Icon size={22} strokeWidth={2} />
            <span>{short}</span>
          </NavLink>
        ))}
      </nav>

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
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mobile-menu-heading">
                <img src="/assesspeak-logo.png" alt="AssessPeak" />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation"
                >
                  <X />
                </button>
              </div>
              <NavList items={NAV_ITEMS} onNavigate={() => setMenuOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

const AdminOnlyAccount = ({ children }) => {
  const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5050/api"
  ).replace(/\/$/, "");

  // Matches the protected backend route created earlier
  const mainAPI = `${API_URL}/api/owner/admin`;

  const [isAuthorized, setIsAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let mounted = true;

    const validateAccount = async () => {
      const token = localStorage.getItem("ownerToken");

      if (!token) {
        if (mounted) setChecking(false);
        return;
      }

      try {
        const response = await axios.get(mainAPI, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!mounted) return;

        // Save renewed JWT
        const newToken = response.headers["x-new-token"];

        if (newToken) {
          localStorage.setItem("ownerToken", newToken);
        }

        // Confirm successful authentication
        if (response.data.success) {
          setIsAuthorized(true);
        } else {
          localStorage.removeItem("ownerToken");
        }

      } catch (error) {
        console.error(
          "Admin Authentication Failed:",
          error.response?.data || error.message
        );

        // Remove invalid or expired token
        localStorage.removeItem("ownerToken");

        if (mounted) {
          setIsAuthorized(false);
        }

      } finally {
        if (mounted) setChecking(false);
      }
    };

    validateAccount();

    return () => {
      mounted = false;
    };
  }, []);

  // Authentication loading screen
  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-gray-500 animate-pulse">
          Verifying administrator account...
        </p>
      </div>
    );
  }

  // Redirect unauthorized users
  if (!isAuthorized) {
    return <Navigate to="/admin/login" replace />;
  }

  // Render protected content
  return children;
};

export default AdminOnlyAccount;


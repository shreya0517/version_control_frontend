/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useEffect, useContext, useState } from "react";

const AuthContext = createContext();
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => localStorage.getItem("userId"));
  const [userProfile, setUserProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!currentUser) {
        setUserProfile(null);
        return;
      }

      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_BASE_URL}/userProfile/${currentUser}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        if (!response.ok) {
          setUserProfile(null);
          return;
        }

        const profile = await response.json();
        setUserProfile(profile);
      } catch {
        setUserProfile(null);
      }
    };

    fetchProfile();
  }, [currentUser]);

  const refreshUserProfile = async () => {
    if (!currentUser) {
      setUserProfile(null);
      return null;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API_BASE_URL}/userProfile/${currentUser}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (!response.ok) {
        return null;
      }

      const profile = await response.json();
      setUserProfile(profile);
      return profile;
    } catch {
      return null;
    }
  };

  const value = {
    currentUser,
    setCurrentUser,
    userProfile,
    setUserProfile,
    refreshUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

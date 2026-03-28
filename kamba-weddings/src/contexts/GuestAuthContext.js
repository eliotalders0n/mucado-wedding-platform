import React, { createContext, useContext, useState, useEffect } from 'react';

const GuestAuthContext = createContext();
const GUEST_STORAGE_KEY = 'mucado-guest';
const LEGACY_GUEST_STORAGE_KEY = 'kamba-guest';

export function useGuestAuth() {
  return useContext(GuestAuthContext);
}

export function GuestAuthProvider({ children }) {
  const [guest, setGuest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedGuest =
        sessionStorage.getItem(GUEST_STORAGE_KEY) ||
        sessionStorage.getItem(LEGACY_GUEST_STORAGE_KEY);
      if (storedGuest) {
        const parsedGuest = JSON.parse(storedGuest);
        setGuest(parsedGuest);
        sessionStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(parsedGuest));
      }
    } catch (error) {
      console.error("Failed to parse guest data from session storage", error);
    }
    setLoading(false);
  }, []);

  const loginGuest = (guestData) => {
    sessionStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(guestData));
    setGuest(guestData);
  };

  const logoutGuest = () => {
    sessionStorage.removeItem(GUEST_STORAGE_KEY);
    sessionStorage.removeItem(LEGACY_GUEST_STORAGE_KEY);
    setGuest(null);
  };

  const value = {
    guest,
    isAuthenticated: guest !== null,
    loginGuest,
    logoutGuest,
  };

  return (
    <GuestAuthContext.Provider value={value}>
      {!loading && children}
    </GuestAuthContext.Provider>
  );
}

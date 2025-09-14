import React, { createContext, useContext, useState, useEffect } from 'react';

const GuestAuthContext = createContext();

export function useGuestAuth() {
  return useContext(GuestAuthContext);
}

export function GuestAuthProvider({ children }) {
  const [guest, setGuest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedGuest = sessionStorage.getItem('kamba-guest');
      if (storedGuest) {
        setGuest(JSON.parse(storedGuest));
      }
    } catch (error) {
      console.error("Failed to parse guest data from session storage", error);
    }
    setLoading(false);
  }, []);

  const loginGuest = (guestData) => {
    sessionStorage.setItem('kamba-guest', JSON.stringify(guestData));
    setGuest(guestData);
  };

  const logoutGuest = () => {
    sessionStorage.removeItem('kamba-guest');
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

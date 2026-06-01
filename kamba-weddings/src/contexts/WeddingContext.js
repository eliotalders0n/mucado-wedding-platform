import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import {
  getUserWeddings,
  createWedding,
  getWedding,
  updateWedding
} from '../firebase/firestore';
import { normalizeEventData } from '../data/eventTypes';

const WeddingContext = createContext();

export function useWedding() {
  return useContext(WeddingContext);
}

export function WeddingProvider({ children }) {
  const [currentWedding, setCurrentWedding] = useState(null);
  const [userWeddings, setUserWeddings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      if (currentUser && mounted) {
        try {
          setLoading(true);
          const weddings = await getUserWeddings(currentUser.uid);

          if (!mounted) return; // Component unmounted, don't update state

          setUserWeddings(weddings);

          // Only set current wedding if user has weddings, don't auto-create
          if (weddings.length > 0) {
            // Set the most recently updated wedding as current
            const sortedWeddings = weddings.sort((a, b) =>
              new Date(b.updatedAt?.toDate?.() || b.updatedAt || 0) -
              new Date(a.updatedAt?.toDate?.() || a.updatedAt || 0)
            );
            setCurrentWedding(sortedWeddings[0]);
          } else {
            // User has no weddings - they need to create one manually
            setCurrentWedding(null);
          }
        } catch (error) {
          console.error('Error loading weddings:', error);
          if (mounted) {
            setCurrentWedding(null);
            setUserWeddings([]);
          }
        } finally {
          if (mounted) {
            setLoading(false);
          }
        }
      } else if (!currentUser && mounted) {
        setCurrentWedding(null);
        setUserWeddings([]);
        setLoading(false);
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, [currentUser]);

  const loadUserWeddings = async () => {
    try {
      setLoading(true);
      const weddings = await getUserWeddings(currentUser.uid);
      setUserWeddings(weddings);

      // Only set current wedding if user has weddings, don't auto-create
      if (weddings.length > 0) {
        // Set the most recently updated wedding as current
        const sortedWeddings = weddings.sort((a, b) =>
          new Date(b.updatedAt?.toDate?.() || b.updatedAt || 0) -
          new Date(a.updatedAt?.toDate?.() || a.updatedAt || 0)
        );
        setCurrentWedding(sortedWeddings[0]);
      } else {
        // User has no weddings - they need to create one manually
        setCurrentWedding(null);
      }
    } catch (error) {
      console.error('Error loading weddings:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNewWedding = async (weddingData) => {
    try {
      const normalizedData = normalizeEventData(weddingData, currentUser.uid);
      const weddingId = await createWedding(currentUser.uid, normalizedData);
      const newWedding = { id: weddingId, ...normalizedData, owners: [currentUser.uid] };
      setUserWeddings(prev => [...prev, newWedding]);
      setCurrentWedding(newWedding);
      return weddingId;
    } catch (error) {
      console.error('Error creating wedding:', error);
      throw error;
    }
  };

  const updateCurrentWedding = async (updates) => {
    if (!currentWedding) return;

    try {
      await updateWedding(currentWedding.id, updates);
      const updatedWedding = normalizeEventData({ ...currentWedding, ...updates });
      setCurrentWedding(updatedWedding);
      setUserWeddings(prev =>
        prev.map(w => w.id === currentWedding.id ? updatedWedding : w)
      );
    } catch (error) {
      console.error('Error updating wedding:', error);
      throw error;
    }
  };

  const switchWedding = async (weddingId) => {
    try {
      const wedding = await getWedding(weddingId);
      if (wedding) {
        setCurrentWedding(wedding);
      }
    } catch (error) {
      console.error('Error switching wedding:', error);
      throw error;
    }
  };

  const value = {
    currentWedding,
    currentEvent: currentWedding,
    userWeddings,
    userEvents: userWeddings,
    loading,
    createNewWedding,
    createNewEvent: createNewWedding,
    updateCurrentWedding,
    updateCurrentEvent: updateCurrentWedding,
    switchWedding,
    switchEvent: switchWedding,
    refreshWeddings: loadUserWeddings
  };

  return (
    <WeddingContext.Provider value={value}>
      {children}
    </WeddingContext.Provider>
  );
}

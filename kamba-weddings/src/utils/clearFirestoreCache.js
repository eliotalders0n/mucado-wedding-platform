/**
 * Utility to clear Firestore IndexedDB cache
 * Use this to fix persistent Firestore errors related to cached data
 */

export const clearFirestoreCache = async () => {
  if (typeof indexedDB === 'undefined') {
    console.log('IndexedDB not available');
    return;
  }

  try {
    // Get all IndexedDB databases
    const databases = await indexedDB.databases();

    // Clear all Firestore-related databases
    for (const db of databases) {
      if (db.name && db.name.includes('firestore')) {
        console.log('Deleting Firestore database:', db.name);
        await new Promise((resolve, reject) => {
          const request = indexedDB.deleteDatabase(db.name);
          request.onsuccess = resolve;
          request.onerror = reject;
        });
      }
    }

    console.log('Firestore cache cleared successfully');
    return true;
  } catch (error) {
    console.error('Error clearing Firestore cache:', error);
    return false;
  }
};

// Call this function in development mode on app start to clear cache
export const clearCacheInDevelopment = () => {
  if (process.env.NODE_ENV === 'development') {
    // Check if we should clear cache (set a flag in localStorage)
    const shouldClear = localStorage.getItem('clearFirestoreCache');

    if (shouldClear === 'true') {
      console.log('Clearing Firestore cache...');
      clearFirestoreCache().then(() => {
        // Remove the flag after clearing
        localStorage.removeItem('clearFirestoreCache');
        // Reload the page to start fresh
        window.location.reload();
      });
    }
  }
};

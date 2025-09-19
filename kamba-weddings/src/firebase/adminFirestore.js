import {
  collection,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  collectionGroup,
  getCountFromServer,
  Timestamp
} from 'firebase/firestore';
import { db } from './config';

// Admin Analytics Functions

// Get total weddings count
export const getTotalWeddingsCount = async () => {
  try {
    const snapshot = await getCountFromServer(collection(db, 'weddings'));
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting weddings count:', error);
    return 0;
  }
};

// Get active users count (users who logged in within last 30 days)
export const getActiveUsersCount = async () => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const q = query(
      collection(db, 'users'),
      where('lastLoginAt', '>=', Timestamp.fromDate(thirtyDaysAgo))
    );

    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting active users count:', error);
    return 0;
  }
};

// Get total photos uploaded across all weddings
export const getTotalPhotosCount = async () => {
  try {
    const snapshot = await getCountFromServer(collectionGroup(db, 'photos'));
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting photos count:', error);
    return 0;
  }
};

// Get portal views count (estimate from photo views and guest activity)
export const getPortalViewsCount = async () => {
  try {
    // This is an approximation - in a real system you'd track page views
    const photosCount = await getTotalPhotosCount();
    const guestsSnapshot = await getCountFromServer(collectionGroup(db, 'guests'));
    const guestsCount = guestsSnapshot.data().count;

    // Estimate: photos * 3 + guests * 5 (average portal interactions)
    return Math.round(photosCount * 3 + guestsCount * 5);
  } catch (error) {
    console.error('Error estimating portal views:', error);
    return 0;
  }
};

// Get weddings created this month
export const getWeddingsThisMonth = async () => {
  try {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const q = query(
      collection(db, 'weddings'),
      where('createdAt', '>=', Timestamp.fromDate(startOfMonth))
    );

    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting weddings this month:', error);
    return 0;
  }
};

// Get users registered this week
export const getUsersThisWeek = async () => {
  try {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const q = query(
      collection(db, 'users'),
      where('createdAt', '>=', Timestamp.fromDate(oneWeekAgo))
    );

    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting users this week:', error);
    return 0;
  }
};

// Get photos uploaded this month
export const getPhotosThisMonth = async () => {
  try {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const q = query(
      collectionGroup(db, 'photos'),
      where('createdAt', '>=', Timestamp.fromDate(startOfMonth))
    );

    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting photos this month:', error);
    return 0;
  }
};

// Get recent system activity
export const getRecentActivity = async () => {
  try {
    const activities = [];

    // Get recent weddings
    const weddingsQuery = query(
      collection(db, 'weddings'),
      orderBy('createdAt', 'desc'),
      limit(3)
    );
    const weddingsSnapshot = await getDocs(weddingsQuery);

    weddingsSnapshot.forEach((doc) => {
      const data = doc.data();
      activities.push({
        action: 'New wedding created',
        user: data.couple || data.partnerNames || data.title || 'Unknown Wedding',
        time: formatRelativeTime(data.createdAt?.toDate()),
        type: 'success'
      });
    });

    // Get recent photos
    const photosQuery = query(
      collectionGroup(db, 'photos'),
      orderBy('createdAt', 'desc'),
      limit(2)
    );
    const photosSnapshot = await getDocs(photosQuery);

    photosSnapshot.forEach((doc) => {
      const data = doc.data();
      activities.push({
        action: 'Photo uploaded',
        user: data.uploadedBy || 'Guest Portal',
        time: formatRelativeTime(data.createdAt?.toDate()),
        type: 'info'
      });
    });

    // Sort by timestamp and return top 5
    return activities
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 5);

  } catch (error) {
    console.error('Error getting recent activity:', error);
    return [];
  }
};

// Get all weddings for admin management
export const getAllWeddings = async () => {
  try {
    const q = query(
      collection(db, 'weddings'),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate(),
        updatedAt: data.updatedAt?.toDate(),
        weddingDate: data.date ? new Date(data.date) : null,
        weddingTime: data.time || null
      };
    });
  } catch (error) {
    console.error('Error getting all weddings:', error);
    return [];
  }
};

// Get all users for admin management
export const getAllUsers = async () => {
  try {
    const q = query(
      collection(db, 'users'),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      lastLoginAt: doc.data().lastLoginAt?.toDate()
    }));
  } catch (error) {
    console.error('Error getting all users:', error);
    return [];
  }
};

// Get photos that need content review
export const getPhotosForReview = async () => {
  try {
    const q = query(
      collectionGroup(db, 'photos'),
      where('needsReview', '==', true),
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate()
    }));
  } catch (error) {
    console.error('Error getting photos for review:', error);
    return [];
  }
};

// Get all photos across all weddings for content management
export const getAllPhotos = async (limitCount = 50) => {
  try {
    const q = query(
      collectionGroup(db, 'photos'),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      path: doc.ref.path, // Store the document path for updates
    }));
  } catch (error) {
    console.error('Error getting all photos:', error);
    return [];
  }
};

// Get flagged/reported photos
export const getFlaggedPhotos = async () => {
  try {
    const q = query(
      collectionGroup(db, 'photos'),
      where('flagged', '==', true),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      path: doc.ref.path,
    }));
  } catch (error) {
    console.error('Error getting flagged photos:', error);
    return [];
  }
};

// Get photos by approval status
export const getPhotosByStatus = async (status) => {
  try {
    const q = query(
      collectionGroup(db, 'photos'),
      where('moderationStatus', '==', status),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      path: doc.ref.path,
    }));
  } catch (error) {
    console.error('Error getting photos by status:', error);
    return [];
  }
};

// Update photo moderation status
export const updatePhotoModerationStatus = async (photoPath, updates) => {
  try {
    // Extract wedding ID and photo ID from path
    const pathParts = photoPath.split('/');
    const weddingId = pathParts[1];
    const photoId = pathParts[3];

    await updateDoc(doc(db, 'weddings', weddingId, 'photos', photoId), {
      ...updates,
      moderatedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating photo moderation status:', error);
    throw error;
  }
};

// Delete photo (admin function)
export const deletePhotoAdmin = async (photoPath) => {
  try {
    const pathParts = photoPath.split('/');
    const weddingId = pathParts[1];
    const photoId = pathParts[3];

    await deleteDoc(doc(db, 'weddings', weddingId, 'photos', photoId));
  } catch (error) {
    console.error('Error deleting photo:', error);
    throw error;
  }
};

// Get content moderation statistics
export const getContentModerationStats = async () => {
  try {
    const [totalPhotos, pendingPhotos, flaggedPhotos, approvedPhotos, rejectedPhotos] = await Promise.all([
      getCountFromServer(collectionGroup(db, 'photos')),
      getCountFromServer(query(collectionGroup(db, 'photos'), where('moderationStatus', '==', 'pending'))),
      getCountFromServer(query(collectionGroup(db, 'photos'), where('flagged', '==', true))),
      getCountFromServer(query(collectionGroup(db, 'photos'), where('moderationStatus', '==', 'approved'))),
      getCountFromServer(query(collectionGroup(db, 'photos'), where('moderationStatus', '==', 'rejected')))
    ]);

    return {
      total: totalPhotos.data().count,
      pending: pendingPhotos.data().count,
      flagged: flaggedPhotos.data().count,
      approved: approvedPhotos.data().count,
      rejected: rejectedPhotos.data().count,
    };
  } catch (error) {
    console.error('Error getting content moderation stats:', error);
    return {
      total: 0,
      pending: 0,
      flagged: 0,
      approved: 0,
      rejected: 0,
    };
  }
};

// Get system storage usage (estimate)
export const getStorageUsage = async () => {
  try {
    const photosCount = await getTotalPhotosCount();
    // Estimate: average photo size 2MB
    const estimatedSizeGB = (photosCount * 2) / 1024;
    // Assume 10GB storage limit for calculation
    const storageLimit = 10;
    const usagePercentage = Math.min((estimatedSizeGB / storageLimit) * 100, 100);

    return {
      usedGB: estimatedSizeGB,
      limitGB: storageLimit,
      percentage: usagePercentage
    };
  } catch (error) {
    console.error('Error calculating storage usage:', error);
    return { usedGB: 0, limitGB: 10, percentage: 0 };
  }
};

// Real-time dashboard data subscription
export const subscribeToAdminDashboard = (callback) => {
  const unsubscribers = [];

  // Subscribe to weddings collection for real-time count updates
  const weddingsUnsub = onSnapshot(
    collection(db, 'weddings'),
    (snapshot) => {
      // This will trigger when weddings are added/removed
      callback({ type: 'weddings_changed', count: snapshot.size });
    }
  );
  unsubscribers.push(weddingsUnsub);

  // Subscribe to users collection
  const usersUnsub = onSnapshot(
    collection(db, 'users'),
    (snapshot) => {
      callback({ type: 'users_changed', count: snapshot.size });
    }
  );
  unsubscribers.push(usersUnsub);

  // Return function to unsubscribe from all
  return () => {
    unsubscribers.forEach(unsub => unsub());
  };
};

// Helper function to format relative time
const formatRelativeTime = (date) => {
  if (!date) return 'Unknown time';

  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

  return date.toLocaleDateString();
};

// Calculate monthly revenue estimate based on actual wedding budgets
export const getMonthlyRevenue = async () => {
  try {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const q = query(
      collection(db, 'weddings'),
      where('createdAt', '>=', Timestamp.fromDate(startOfMonth))
    );
    const snapshot = await getDocs(q);

    let totalRevenue = 0;
    let weddingsCount = 0;

    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data.totalBudget) {
        // Estimate 10% service fee from total budget
        totalRevenue += data.totalBudget * 0.1;
      } else {
        // Default estimate if no budget specified
        totalRevenue += 15000;
      }
      weddingsCount++;
    });

    return {
      amount: totalRevenue,
      weddingsCount,
      averagePerWedding: weddingsCount > 0 ? totalRevenue / weddingsCount : 0
    };
  } catch (error) {
    console.error('Error calculating monthly revenue:', error);
    return { amount: 0, weddingsCount: 0, averagePerWedding: 0 };
  }
};

// Get system health metrics
export const getSystemHealth = async () => {
  try {
    // This would typically check various system metrics
    // For now, we'll return a calculated health score

    const totalWeddings = await getTotalWeddingsCount();
    const activeUsers = await getActiveUsersCount();
    const storage = await getStorageUsage();

    // Calculate health score based on various factors
    let healthScore = 100;

    // Deduct for high storage usage
    if (storage.percentage > 90) healthScore -= 20;
    else if (storage.percentage > 70) healthScore -= 10;

    // Deduct if no active users (system not being used)
    if (activeUsers === 0 && totalWeddings > 0) healthScore -= 30;

    // Ensure score doesn't go below 0
    healthScore = Math.max(0, healthScore);

    return {
      score: healthScore,
      status: healthScore >= 90 ? 'excellent' : healthScore >= 70 ? 'good' : healthScore >= 50 ? 'fair' : 'poor',
      factors: {
        storage: storage.percentage,
        activeUsers,
        totalWeddings
      }
    };
  } catch (error) {
    console.error('Error calculating system health:', error);
    return { score: 0, status: 'unknown', factors: {} };
  }
};
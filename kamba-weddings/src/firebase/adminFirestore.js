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
  addDoc,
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

// Get active weddings count (spec requirement)
export const getActiveWeddingsCount = async () => {
  try {
    const q = query(
      collection(db, 'weddings'),
      where('status', 'in', ['planning', 'in_progress', 'upcoming'])
    );
    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting active weddings count:', error);
    return 0;
  }
};

// Get total users count (spec requirement)
export const getTotalUsersCount = async () => {
  try {
    const snapshot = await getCountFromServer(collection(db, 'users'));
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting total users count:', error);
    return 0;
  }
};

// Get couples count (spec requirement)
export const getCouplesCount = async () => {
  try {
    const q = query(
      collection(db, 'users'),
      where('role', '==', 'couple')
    );
    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting couples count:', error);
    return 0;
  }
};

// Get total guests count (spec requirement)
export const getTotalGuestsCount = async () => {
  try {
    const snapshot = await getCountFromServer(collectionGroup(db, 'guests'));
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting total guests count:', error);
    return 0;
  }
};

// Get QR scans count (spec requirement)
export const getQRScansCount = async () => {
  try {
    const snapshot = await getCountFromServer(collection(db, 'qrScans'));
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting QR scans count:', error);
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

// VENDOR MANAGEMENT FUNCTIONS

// Get all vendors for admin management
export const getAllVendors = async () => {
  try {
    const q = query(
      collection(db, 'vendors'),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      updatedAt: doc.data().updatedAt?.toDate()
    }));
  } catch (error) {
    console.error('Error getting all vendors:', error);
    return [];
  }
};

// Get vendor statistics
export const getVendorStats = async () => {
  try {
    const [totalVendors, activeVendors, pendingVendors] = await Promise.all([
      getCountFromServer(collection(db, 'vendors')),
      getCountFromServer(query(collection(db, 'vendors'), where('status', '==', 'active'))),
      getCountFromServer(query(collection(db, 'vendors'), where('status', '==', 'pending')))
    ]);

    // Calculate estimated revenue from vendor commissions
    const vendorsQuery = query(collection(db, 'vendors'), where('status', '==', 'active'));
    const vendorsSnapshot = await getDocs(vendorsQuery);
    let totalRevenue = 0;

    vendorsSnapshot.forEach((doc) => {
      const vendor = doc.data();
      // Estimate monthly revenue based on vendor bookings (simplified)
      totalRevenue += vendor.monthlyBookings ? vendor.monthlyBookings * 500 : 1000;
    });

    return {
      total: totalVendors.data().count,
      active: activeVendors.data().count,
      pending: pendingVendors.data().count,
      revenue: totalRevenue
    };
  } catch (error) {
    console.error('Error getting vendor stats:', error);
    return { total: 0, active: 0, pending: 0, revenue: 0 };
  }
};

// Approve vendor application
export const approveVendor = async (vendorId) => {
  try {
    await updateDoc(doc(db, 'vendors', vendorId), {
      status: 'active',
      approvedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error approving vendor:', error);
    throw error;
  }
};

// Reject vendor application
export const rejectVendor = async (vendorId) => {
  try {
    await updateDoc(doc(db, 'vendors', vendorId), {
      status: 'rejected',
      rejectedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error rejecting vendor:', error);
    throw error;
  }
};

// Update vendor status (active/suspended)
export const updateVendorStatus = async (vendorId, status) => {
  try {
    await updateDoc(doc(db, 'vendors', vendorId), {
      status,
      updatedAt: serverTimestamp(),
      ...(status === 'suspended' && { suspendedAt: serverTimestamp() }),
      ...(status === 'active' && { reactivatedAt: serverTimestamp() })
    });
  } catch (error) {
    console.error('Error updating vendor status:', error);
    throw error;
  }
};

// Get vendor bookings for performance tracking
export const getVendorBookings = async (vendorId) => {
  try {
    const q = query(
      collectionGroup(db, 'bookings'),
      where('vendorId', '==', vendorId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      eventDate: doc.data().eventDate?.toDate()
    }));
  } catch (error) {
    console.error('Error getting vendor bookings:', error);
    return [];
  }
};

// Create new vendor (admin function)
export const createVendor = async (vendorData) => {
  try {
    const docRef = await addDoc(collection(db, 'vendors'), {
      ...vendorData,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating vendor:', error);
    throw error;
  }
};

// Update vendor information
export const updateVendor = async (vendorId, updates) => {
  try {
    await updateDoc(doc(db, 'vendors', vendorId), {
      ...updates,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating vendor:', error);
    throw error;
  }
};

// Delete vendor (admin function)
export const deleteVendor = async (vendorId) => {
  try {
    await deleteDoc(doc(db, 'vendors', vendorId));
  } catch (error) {
    console.error('Error deleting vendor:', error);
    throw error;
  }
};

// Get vendors by category for marketplace management
export const getVendorsByCategory = async (category) => {
  try {
    const q = query(
      collection(db, 'vendors'),
      where('category', '==', category),
      where('status', '==', 'active'),
      orderBy('rating', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate()
    }));
  } catch (error) {
    console.error('Error getting vendors by category:', error);
    return [];
  }
};

// Get vendor performance metrics
export const getVendorPerformance = async (vendorId) => {
  try {
    const bookingsQuery = query(
      collectionGroup(db, 'bookings'),
      where('vendorId', '==', vendorId)
    );
    const bookingsSnapshot = await getDocs(bookingsQuery);

    let totalBookings = 0;
    let totalRevenue = 0;
    let completedBookings = 0;
    let averageRating = 0;
    let totalRatings = 0;

    bookingsSnapshot.forEach((doc) => {
      const booking = doc.data();
      totalBookings++;
      totalRevenue += booking.amount || 0;

      if (booking.status === 'completed') {
        completedBookings++;
      }

      if (booking.rating) {
        averageRating += booking.rating;
        totalRatings++;
      }
    });

    return {
      totalBookings,
      totalRevenue,
      completedBookings,
      completionRate: totalBookings > 0 ? (completedBookings / totalBookings) * 100 : 0,
      averageRating: totalRatings > 0 ? averageRating / totalRatings : 0,
      totalRatings
    };
  } catch (error) {
    console.error('Error getting vendor performance:', error);
    return {
      totalBookings: 0,
      totalRevenue: 0,
      completedBookings: 0,
      completionRate: 0,
      averageRating: 0,
      totalRatings: 0
    };
  }
};

// USER MANAGEMENT FUNCTIONS

// Get user statistics
export const getUserStats = async () => {
  try {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [totalUsers, newUsersThisMonth, activeUsers, totalWeddings] = await Promise.all([
      getCountFromServer(collection(db, 'users')),
      getCountFromServer(query(collection(db, 'users'), where('createdAt', '>=', Timestamp.fromDate(startOfMonth)))),
      getCountFromServer(query(collection(db, 'users'), where('lastLoginAt', '>=', Timestamp.fromDate(thirtyDaysAgo)))),
      getCountFromServer(collection(db, 'weddings'))
    ]);

    return {
      total: totalUsers.data().count,
      active: activeUsers.data().count,
      thisMonth: newUsersThisMonth.data().count,
      totalWeddings: totalWeddings.data().count
    };
  } catch (error) {
    console.error('Error getting user stats:', error);
    return { total: 0, active: 0, thisMonth: 0, totalWeddings: 0 };
  }
};

// Update user status
export const updateUserStatus = async (userId, status) => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      status,
      updatedAt: serverTimestamp(),
      ...(status === 'suspended' && { suspendedAt: serverTimestamp() }),
      ...(status === 'active' && { reactivatedAt: serverTimestamp() })
    });
  } catch (error) {
    console.error('Error updating user status:', error);
    throw error;
  }
};

// Delete user (admin function)
export const deleteUser = async (userId) => {
  try {
    await deleteDoc(doc(db, 'users', userId));
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};

// Get user's weddings
export const getUserWeddings = async (userId) => {
  try {
    const q = query(
      collection(db, 'weddings'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      date: doc.data().date ? new Date(doc.data().date) : null
    }));
  } catch (error) {
    console.error('Error getting user weddings:', error);
    return [];
  }
};

// COUPLES DATA FUNCTIONS (from spec)

// Get couples data
export const getCouplesData = async () => {
  try {
    const q = query(
      collection(db, 'users'),
      where('role', '==', 'couple'),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    const couplesWithWeddings = await Promise.all(
      querySnapshot.docs.map(async (doc) => {
        const couple = { id: doc.id, ...doc.data() };

        // Get wedding data for this couple
        const weddingsQuery = query(
          collection(db, 'weddings'),
          where('userId', '==', doc.id)
        );
        const weddingsSnapshot = await getDocs(weddingsQuery);

        if (!weddingsSnapshot.empty) {
          const wedding = weddingsSnapshot.docs[0].data();
          couple.weddingDate = wedding.date;
          couple.planningProgress = wedding.progress || 0;
          couple.weddingTitle = wedding.title;
        }

        couple.createdAt = couple.createdAt?.toDate();
        couple.lastLoginAt = couple.lastLoginAt?.toDate();

        return couple;
      })
    );

    return couplesWithWeddings;
  } catch (error) {
    console.error('Error getting couples data:', error);
    return [];
  }
};

// Get couple statistics
export const getCoupleStats = async () => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const [totalCouples, activeCouples, newCouplesThisMonth, premiumCouples, totalWeddings] = await Promise.all([
      getCountFromServer(query(collection(db, 'users'), where('role', '==', 'couple'))),
      getCountFromServer(query(
        collection(db, 'users'),
        where('role', '==', 'couple'),
        where('lastLoginAt', '>=', Timestamp.fromDate(thirtyDaysAgo))
      )),
      getCountFromServer(query(
        collection(db, 'users'),
        where('role', '==', 'couple'),
        where('createdAt', '>=', Timestamp.fromDate(startOfMonth))
      )),
      getCountFromServer(query(
        collection(db, 'users'),
        where('role', '==', 'couple'),
        where('plan', '==', 'premium')
      )),
      getCountFromServer(collection(db, 'weddings'))
    ]);

    return {
      total: totalCouples.data().count,
      active: activeCouples.data().count,
      thisMonth: newCouplesThisMonth.data().count,
      withPremium: premiumCouples.data().count,
      totalWeddings: totalWeddings.data().count
    };
  } catch (error) {
    console.error('Error getting couple stats:', error);
    return { total: 0, active: 0, thisMonth: 0, withPremium: 0, totalWeddings: 0 };
  }
};

// GUESTS DATA FUNCTIONS (from spec)

// Get guests data
export const getGuestsData = async () => {
  try {
    const guestsQuery = query(
      collectionGroup(db, 'guests'),
      orderBy('lastActivity', 'desc'),
      limit(100) // Limit for performance
    );
    const querySnapshot = await getDocs(guestsQuery);

    const guests = await Promise.all(
      querySnapshot.docs.map(async (doc) => {
        const guest = { id: doc.id, ...doc.data() };

        // Get wedding title from the path
        const pathParts = doc.ref.path.split('/');
        const weddingId = pathParts[1];

        try {
          const weddingDoc = await getDoc(doc(db, 'weddings', weddingId));
          if (weddingDoc.exists()) {
            const wedding = weddingDoc.data();
            guest.weddingTitle = wedding.title || wedding.partnerNames || 'Unknown Wedding';
          }
        } catch (error) {
          guest.weddingTitle = 'Unknown Wedding';
        }

        guest.lastActivity = guest.lastActivity?.toDate();
        guest.createdAt = guest.createdAt?.toDate();

        return guest;
      })
    );

    return guests;
  } catch (error) {
    console.error('Error getting guests data:', error);
    return [];
  }
};

// Get guest statistics
export const getGuestStats = async () => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const [totalGuests, activeGuests, newGuestsThisMonth] = await Promise.all([
      getCountFromServer(collectionGroup(db, 'guests')),
      getCountFromServer(query(
        collectionGroup(db, 'guests'),
        where('lastActivity', '>=', Timestamp.fromDate(sevenDaysAgo))
      )),
      getCountFromServer(query(
        collectionGroup(db, 'guests'),
        where('createdAt', '>=', Timestamp.fromDate(startOfMonth))
      ))
    ]);

    // Get total interactions (photos uploaded + QR scans)
    const [totalPhotos, totalQRScans] = await Promise.all([
      getCountFromServer(collectionGroup(db, 'photos')),
      getCountFromServer(collection(db, 'qrScans'))
    ]);

    return {
      total: totalGuests.data().count,
      active: activeGuests.data().count,
      thisMonth: newGuestsThisMonth.data().count,
      totalInteractions: totalPhotos.data().count + totalQRScans.data().count
    };
  } catch (error) {
    console.error('Error getting guest stats:', error);
    return { total: 0, active: 0, thisMonth: 0, totalInteractions: 0 };
  }
};

// FINANCE MANAGEMENT FUNCTIONS

// Get comprehensive finance statistics
export const getFinanceStats = async () => {
  try {
    const currentMonth = new Date();
    currentMonth.setDate(1);
    currentMonth.setHours(0, 0, 0, 0);

    const lastMonth = new Date(currentMonth);
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    // Get current month revenue
    const monthlyRevenueData = await getMonthlyRevenue();

    // Get vendor payouts
    const vendorPayoutsQuery = query(
      collection(db, 'vendor-payouts'),
      where('status', '==', 'pending')
    );
    const vendorPayoutsSnapshot = await getDocs(vendorPayoutsQuery);

    let pendingPayouts = 0;
    vendorPayoutsSnapshot.forEach(doc => {
      pendingPayouts += doc.data().amount || 0;
    });

    // Calculate total commissions (10% of wedding budgets)
    const weddingsQuery = query(collection(db, 'weddings'));
    const weddingsSnapshot = await getDocs(weddingsQuery);

    let totalRevenue = 0;
    let totalCommissions = 0;

    weddingsSnapshot.forEach(doc => {
      const wedding = doc.data();
      if (wedding.totalBudget) {
        totalRevenue += wedding.totalBudget;
        totalCommissions += wedding.totalBudget * 0.1; // 10% commission
      }
    });

    // Calculate vendor payments made
    const paidPayoutsQuery = query(
      collection(db, 'vendor-payouts'),
      where('status', '==', 'completed')
    );
    const paidPayoutsSnapshot = await getDocs(paidPayoutsQuery);

    let vendorPayments = 0;
    paidPayoutsSnapshot.forEach(doc => {
      vendorPayments += doc.data().amount || 0;
    });

    return {
      totalRevenue,
      monthlyRevenue: monthlyRevenueData.amount,
      pendingPayouts,
      totalCommissions,
      revenueGrowth: 12.5, // Simplified - would calculate from historical data
      vendorPayments
    };
  } catch (error) {
    console.error('Error getting finance stats:', error);
    return {
      totalRevenue: 0,
      monthlyRevenue: 0,
      pendingPayouts: 0,
      totalCommissions: 0,
      revenueGrowth: 0,
      vendorPayments: 0
    };
  }
};

// Get vendor payouts with filtering
export const getVendorPayouts = async (statusFilter = 'all') => {
  try {
    let q = query(
      collection(db, 'vendor-payouts'),
      orderBy('dueDate', 'desc')
    );

    if (statusFilter !== 'all') {
      q = query(
        collection(db, 'vendor-payouts'),
        where('status', '==', statusFilter),
        orderBy('dueDate', 'desc')
      );
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      dueDate: doc.data().dueDate?.toDate(),
      createdAt: doc.data().createdAt?.toDate(),
      processedAt: doc.data().processedAt?.toDate()
    }));
  } catch (error) {
    console.error('Error getting vendor payouts:', error);
    return [];
  }
};

// Get wedding revenue breakdown
export const getWeddingRevenue = async (period = 'this_month') => {
  try {
    let startDate = new Date();

    switch (period) {
      case 'last_month':
        startDate.setMonth(startDate.getMonth() - 1);
        startDate.setDate(1);
        break;
      case 'this_quarter':
        startDate = new Date(startDate.getFullYear(), Math.floor(startDate.getMonth() / 3) * 3, 1);
        break;
      case 'this_year':
        startDate = new Date(startDate.getFullYear(), 0, 1);
        break;
      default: // this_month
        startDate.setDate(1);
    }

    startDate.setHours(0, 0, 0, 0);

    const q = query(
      collection(db, 'weddings'),
      where('createdAt', '>=', Timestamp.fromDate(startDate))
    );

    const querySnapshot = await getDocs(q);

    const breakdown = {
      'Wedding Planning Packages': 0,
      'Vendor Commissions': 0,
      'Premium Features': 0,
      'Photo Services': 0
    };

    querySnapshot.forEach(doc => {
      const wedding = doc.data();
      if (wedding.totalBudget) {
        breakdown['Wedding Planning Packages'] += wedding.totalBudget * 0.15; // 15% planning fee
        breakdown['Vendor Commissions'] += wedding.totalBudget * 0.1; // 10% vendor commission
        breakdown['Premium Features'] += wedding.totalBudget * 0.03; // 3% premium features
        breakdown['Photo Services'] += wedding.totalBudget * 0.05; // 5% photo services
      }
    });

    return Object.entries(breakdown).map(([source, amount]) => ({
      source,
      amount
    }));
  } catch (error) {
    console.error('Error getting wedding revenue:', error);
    return [];
  }
};

// Get monthly transactions
export const getMonthlyTransactions = async (period = 'this_month') => {
  try {
    // This would typically come from a transactions collection
    // For now, we'll generate sample data based on weddings and payouts

    const transactions = [];

    // Add wedding booking transactions
    const weddingsQuery = query(
      collection(db, 'weddings'),
      orderBy('createdAt', 'desc'),
      limit(20)
    );
    const weddingsSnapshot = await getDocs(weddingsQuery);

    weddingsSnapshot.forEach(doc => {
      const wedding = doc.data();
      if (wedding.totalBudget) {
        transactions.push({
          date: wedding.createdAt?.toDate(),
          description: `Wedding booking - ${wedding.title || wedding.partnerNames || 'New Wedding'}`,
          type: 'income',
          amount: wedding.totalBudget * 0.1, // 10% commission
          status: 'completed'
        });
      }
    });

    // Add vendor payout transactions
    const payoutsQuery = query(
      collection(db, 'vendor-payouts'),
      orderBy('processedAt', 'desc'),
      limit(10)
    );
    const payoutsSnapshot = await getDocs(payoutsQuery);

    payoutsSnapshot.forEach(doc => {
      const payout = doc.data();
      transactions.push({
        date: payout.processedAt?.toDate() || payout.createdAt?.toDate(),
        description: `Vendor payout - ${payout.vendorName}`,
        type: 'expense',
        amount: payout.amount,
        status: payout.status
      });
    });

    // Sort by date, most recent first
    return transactions.sort((a, b) => (b.date || new Date()) - (a.date || new Date()));
  } catch (error) {
    console.error('Error getting monthly transactions:', error);
    return [];
  }
};

// Process vendor payout
export const processVendorPayout = async (payoutId, amount) => {
  try {
    await updateDoc(doc(db, 'vendor-payouts', payoutId), {
      status: 'completed',
      processedAt: serverTimestamp(),
      processedAmount: amount,
      updatedAt: serverTimestamp()
    });

    // Create transaction record
    await addDoc(collection(db, 'transactions'), {
      type: 'vendor_payout',
      payoutId,
      amount,
      status: 'completed',
      createdAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error processing vendor payout:', error);
    throw error;
  }
};

// Get commission breakdown
export const getCommissionBreakdown = async () => {
  try {
    const vendorsQuery = query(collection(db, 'vendors'), where('status', '==', 'active'));
    const vendorsSnapshot = await getDocs(vendorsQuery);

    const breakdown = {};

    for (const vendorDoc of vendorsSnapshot.docs) {
      const vendor = vendorDoc.data();
      const category = vendor.category || 'Other';

      // Get bookings for this vendor
      const bookingsQuery = query(
        collectionGroup(db, 'bookings'),
        where('vendorId', '==', vendorDoc.id),
        where('status', '==', 'completed')
      );
      const bookingsSnapshot = await getDocs(bookingsQuery);

      let categoryTotal = breakdown[category] || 0;
      bookingsSnapshot.forEach(bookingDoc => {
        const booking = bookingDoc.data();
        categoryTotal += (booking.amount || 0) * 0.1; // 10% commission
      });

      breakdown[category] = categoryTotal;
    }

    return Object.entries(breakdown).map(([category, amount]) => ({
      category,
      amount,
      percentage: 0 // Calculate after getting total
    }));
  } catch (error) {
    console.error('Error getting commission breakdown:', error);
    return [];
  }
};

// Export financial data
export const exportFinancialData = async (period = 'this_month') => {
  try {
    const [transactions, payouts, revenue] = await Promise.all([
      getMonthlyTransactions(period),
      getVendorPayouts('all'),
      getWeddingRevenue(period)
    ]);

    // Combine all data for export
    const exportData = [
      // Transactions
      ...transactions.map(t => ({
        Type: 'Transaction',
        Date: t.date?.toLocaleDateString() || '',
        Description: t.description,
        Category: t.type,
        Amount: t.amount,
        Status: t.status
      })),
      // Payouts
      ...payouts.map(p => ({
        Type: 'Vendor Payout',
        Date: p.dueDate?.toLocaleDateString() || '',
        Description: `Payout to ${p.vendorName}`,
        Category: p.category || 'Vendor',
        Amount: p.amount,
        Status: p.status
      })),
      // Revenue breakdown
      ...revenue.map(r => ({
        Type: 'Revenue',
        Date: new Date().toLocaleDateString(),
        Description: r.source,
        Category: 'Income',
        Amount: r.amount,
        Status: 'completed'
      }))
    ];

    return exportData;
  } catch (error) {
    console.error('Error exporting financial data:', error);
    return [];
  }
};

// QR & GUEST EXPERIENCE MANAGEMENT FUNCTIONS (from spec)

// Get QR analytics data
export const getQRAnalytics = async (period = 'all') => {
  try {
    let startDate = null;

    if (period !== 'all') {
      startDate = new Date();
      switch (period) {
        case 'today':
          startDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          startDate.setDate(startDate.getDate() - 7);
          break;
        case 'month':
          startDate.setMonth(startDate.getMonth() - 1);
          break;
      }
    }

    // Base query for QR scans
    let scansQuery = collection(db, 'qrScans');
    if (startDate) {
      scansQuery = query(scansQuery, where('scanTime', '>=', Timestamp.fromDate(startDate)));
    }

    const scansSnapshot = await getDocs(scansQuery);
    const totalScans = scansSnapshot.size;

    // Get unique guests
    const uniqueGuests = new Set();
    const weddingScans = {};

    scansSnapshot.forEach(doc => {
      const scan = doc.data();
      if (scan.guestId) uniqueGuests.add(scan.guestId);
      if (scan.weddingId) {
        weddingScans[scan.weddingId] = (weddingScans[scan.weddingId] || 0) + 1;
      }
    });

    // Get active weddings with QR enabled
    const activeWeddingsQuery = query(
      collection(db, 'weddings'),
      where('qrEnabled', '==', true)
    );
    const activeWeddingsSnapshot = await getDocs(activeWeddingsQuery);

    // Calculate top performing weddings
    const topPerforming = Object.entries(weddingScans)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(async ([weddingId, scans]) => {
        try {
          const weddingDoc = await getDoc(doc(db, 'weddings', weddingId));
          const wedding = weddingDoc.data();
          return {
            title: wedding?.title || wedding?.partnerNames || 'Unknown Wedding',
            scans,
            date: wedding?.date ? new Date(wedding.date).toLocaleDateString() : 'Unknown'
          };
        } catch (error) {
          return {
            title: 'Unknown Wedding',
            scans,
            date: 'Unknown'
          };
        }
      });

    const topPerformingResolved = await Promise.all(topPerforming);

    return {
      totalScans,
      uniqueGuests: uniqueGuests.size,
      activeWeddings: activeWeddingsSnapshot.size,
      topPerforming: topPerformingResolved,
      scanGrowth: 15.3, // Simplified - would calculate from historical data
      engagementRate: Math.round((uniqueGuests.size / Math.max(totalScans, 1)) * 100)
    };
  } catch (error) {
    console.error('Error getting QR analytics:', error);
    return {
      totalScans: 0,
      uniqueGuests: 0,
      activeWeddings: 0,
      topPerforming: [],
      scanGrowth: 0,
      engagementRate: 0
    };
  }
};

// Get QR scans data for table display
export const getQRScansData = async (period = 'all') => {
  try {
    let startDate = null;

    if (period !== 'all') {
      startDate = new Date();
      switch (period) {
        case 'today':
          startDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          startDate.setDate(startDate.getDate() - 7);
          break;
        case 'month':
          startDate.setMonth(startDate.getMonth() - 1);
          break;
      }
    }

    let q = query(
      collection(db, 'qrScans'),
      orderBy('scanTime', 'desc'),
      limit(100)
    );

    if (startDate) {
      q = query(
        collection(db, 'qrScans'),
        where('scanTime', '>=', Timestamp.fromDate(startDate)),
        orderBy('scanTime', 'desc'),
        limit(100)
      );
    }

    const querySnapshot = await getDocs(q);

    const scansWithDetails = await Promise.all(
      querySnapshot.docs.map(async (scanDoc) => {
        const scan = scanDoc.data();

        // Get wedding details
        let weddingTitle = 'Unknown Wedding';
        if (scan.weddingId) {
          try {
            const weddingDoc = await getDoc(doc(db, 'weddings', scan.weddingId));
            if (weddingDoc.exists()) {
              const wedding = weddingDoc.data();
              weddingTitle = wedding.title || wedding.partnerNames || 'Unknown Wedding';
            }
          } catch (error) {
            // Keep default title
          }
        }

        return {
          id: scanDoc.id,
          weddingTitle,
          guestName: scan.guestName || scan.guestId || 'Anonymous',
          scanTime: scan.scanTime?.toDate(),
          location: scan.location || scan.ipLocation,
          deviceType: scan.deviceType || 'Unknown',
          userAgent: scan.userAgent
        };
      })
    );

    return scansWithDetails;
  } catch (error) {
    console.error('Error getting QR scans data:', error);
    return [];
  }
};

// Get QR templates
export const getQRTemplates = async () => {
  try {
    const q = query(collection(db, 'qrTemplates'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);

    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      updatedAt: doc.data().updatedAt?.toDate()
    }));
  } catch (error) {
    console.error('Error getting QR templates:', error);
    return [
      { id: 'default', name: 'Default Template', isDefault: true, usageCount: 0 },
      { id: 'elegant', name: 'Elegant Template', isDefault: false, usageCount: 0 },
      { id: 'modern', name: 'Modern Template', isDefault: false, usageCount: 0 }
    ];
  }
};

// Update QR settings
export const updateQRSettings = async (settings) => {
  try {
    await updateDoc(doc(db, 'admin', 'qrSettings'), {
      ...settings,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating QR settings:', error);
    throw error;
  }
};

// Create QR template
export const createQRTemplate = async (templateData) => {
  try {
    await addDoc(collection(db, 'qrTemplates'), {
      ...templateData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error creating QR template:', error);
    throw error;
  }
};

// Update QR template
export const updateQRTemplate = async (templateId, updates) => {
  try {
    await updateDoc(doc(db, 'qrTemplates', templateId), {
      ...updates,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating QR template:', error);
    throw error;
  }
};

// Toggle QR access for specific wedding
export const toggleQRAccess = async (weddingId, enabled) => {
  try {
    await updateDoc(doc(db, 'weddings', weddingId), {
      qrEnabled: enabled,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error toggling QR access:', error);
    throw error;
  }
};

// Get guest interactions for specific wedding
export const getGuestInteractions = async (weddingId) => {
  try {
    const [photos, scans, rsvps] = await Promise.all([
      getDocs(collection(db, 'weddings', weddingId, 'photos')),
      getDocs(query(collection(db, 'qrScans'), where('weddingId', '==', weddingId))),
      getDocs(collection(db, 'weddings', weddingId, 'guests'))
    ]);

    return {
      photosUploaded: photos.size,
      qrScans: scans.size,
      guestCount: rsvps.size,
      interactions: photos.size + scans.size
    };
  } catch (error) {
    console.error('Error getting guest interactions:', error);
    return { photosUploaded: 0, qrScans: 0, guestCount: 0, interactions: 0 };
  }
};
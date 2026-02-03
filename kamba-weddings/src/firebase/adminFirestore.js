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
  setDoc,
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

// Get completed weddings count
export const getCompletedWeddingsCount = async () => {
  try {
    const q = query(
      collection(db, 'weddings'),
      where('status', '==', 'completed')
    );
    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
  } catch (error) {
    console.error('Error getting completed weddings count:', error);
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
    },
    (error) => {
      console.error('Error subscribing to weddings:', error);
      // Return 0 count on error to prevent UI issues
      callback({ type: 'weddings_changed', count: 0, error: true });
    }
  );
  unsubscribers.push(weddingsUnsub);

  // Subscribe to users collection
  const usersUnsub = onSnapshot(
    collection(db, 'users'),
    (snapshot) => {
      callback({ type: 'users_changed', count: snapshot.size });
    },
    (error) => {
      console.error('Error subscribing to users:', error);
      // Return 0 count on error to prevent UI issues
      callback({ type: 'users_changed', count: 0, error: true });
    }
  );
  unsubscribers.push(usersUnsub);

  // Return function to unsubscribe from all
  return () => {
    unsubscribers.forEach(unsub => {
      try {
        unsub();
      } catch (err) {
        console.error('Error unsubscribing from dashboard:', err);
      }
    });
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

// Calculate revenue growth percentage from historical data
export const calculateRevenueGrowth = async () => {
  try {
    const currentMonth = new Date();
    currentMonth.setDate(1);
    currentMonth.setHours(0, 0, 0, 0);

    const lastMonth = new Date(currentMonth);
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    // Get current month revenue
    const currentMonthQuery = query(
      collection(db, 'weddings'),
      where('createdAt', '>=', Timestamp.fromDate(currentMonth))
    );
    const currentSnapshot = await getDocs(currentMonthQuery);

    let currentRevenue = 0;
    currentSnapshot.forEach((doc) => {
      const data = doc.data();
      currentRevenue += data.totalBudget ? data.totalBudget * 0.1 : 15000;
    });

    // Get last month revenue
    const lastMonthQuery = query(
      collection(db, 'weddings'),
      where('createdAt', '>=', Timestamp.fromDate(lastMonth)),
      where('createdAt', '<', Timestamp.fromDate(currentMonth))
    );
    const lastSnapshot = await getDocs(lastMonthQuery);

    let lastRevenue = 0;
    lastSnapshot.forEach((doc) => {
      const data = doc.data();
      lastRevenue += data.totalBudget ? data.totalBudget * 0.1 : 15000;
    });

    // Calculate growth percentage
    if (lastRevenue === 0) {
      return currentRevenue > 0 ? 100 : 0;
    }

    const growthPercentage = ((currentRevenue - lastRevenue) / lastRevenue) * 100;
    return Math.round(growthPercentage * 10) / 10; // Round to 1 decimal place
  } catch (error) {
    console.error('Error calculating revenue growth:', error);
    return 0;
  }
};

// Get annual revenue from past 12 months
export const getAnnualRevenue = async () => {
  try {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    const q = query(
      collection(db, 'weddings'),
      where('createdAt', '>=', Timestamp.fromDate(oneYearAgo))
    );
    const snapshot = await getDocs(q);

    let totalRevenue = 0;
    snapshot.forEach((doc) => {
      const data = doc.data();
      totalRevenue += data.totalBudget ? data.totalBudget * 0.1 : 15000;
    });

    return totalRevenue;
  } catch (error) {
    console.error('Error calculating annual revenue:', error);
    return 0;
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

// Update vendor payment information
export const updateVendorPaymentInfo = async (vendorId, paymentInfo) => {
  try {
    await updateDoc(doc(db, 'vendors', vendorId), {
      paymentInfo: {
        ...paymentInfo,
        updatedAt: serverTimestamp()
      },
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating vendor payment info:', error);
    throw error;
  }
};

// Get vendor payment history
export const getVendorPaymentHistory = async (vendorId) => {
  try {
    const q = query(
      collection(db, 'vendor-payouts'),
      where('vendorId', '==', vendorId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      processedAt: doc.data().processedAt?.toDate(),
      dueDate: doc.data().dueDate?.toDate()
    }));
  } catch (error) {
    console.error('Error getting vendor payment history:', error);
    return [];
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

    // Get current month revenue and growth
    const [monthlyRevenueData, revenueGrowth] = await Promise.all([
      getMonthlyRevenue(),
      calculateRevenueGrowth()
    ]);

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
      revenueGrowth,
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

// Process vendor payout with confirmation details (cash/bank transfer)
export const confirmVendorPayout = async (payoutId, confirmationData) => {
  try {
    const { amount, paymentMethod, notes, receiptUrl, confirmedBy } = confirmationData;

    await updateDoc(doc(db, 'vendor-payouts', payoutId), {
      status: 'completed',
      processedAt: serverTimestamp(),
      processedAmount: amount,
      paymentMethod: paymentMethod || 'cash',
      paymentNotes: notes,
      receiptUrl: receiptUrl || null,
      confirmedBy,
      updatedAt: serverTimestamp()
    });

    // Create transaction record with confirmation details
    await addDoc(collection(db, 'transactions'), {
      type: 'vendor_payout',
      payoutId,
      amount,
      paymentMethod: paymentMethod || 'cash',
      notes,
      receiptUrl: receiptUrl || null,
      confirmedBy,
      status: 'completed',
      createdAt: serverTimestamp()
    });

    return { success: true };
  } catch (error) {
    console.error('Error confirming vendor payout:', error);
    throw error;
  }
};

// Create vendor payout with payment details
export const createVendorPayout = async (payoutData) => {
  try {
    const docRef = await addDoc(collection(db, 'vendor-payouts'), {
      ...payoutData,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating vendor payout:', error);
    throw error;
  }
};

// Update payout receipt
export const updatePayoutReceipt = async (payoutId, receiptUrl, receiptNotes) => {
  try {
    await updateDoc(doc(db, 'vendor-payouts', payoutId), {
      receiptUrl,
      receiptNotes,
      receiptUploadedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating payout receipt:', error);
    throw error;
  }
};

// Mark payout as processing
export const markPayoutProcessing = async (payoutId, processingNotes) => {
  try {
    await updateDoc(doc(db, 'vendor-payouts', payoutId), {
      status: 'processing',
      processingNotes,
      processingStartedAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error marking payout as processing:', error);
    throw error;
  }
};

// BUDGET-BASED PAYOUT FUNCTIONS

// Get all budget items across all weddings with vendor information
export const getAllBudgetItemsWithVendors = async () => {
  try {
    const weddings = await getDocs(collection(db, 'weddings'));
    const allBudgetItems = [];

    for (const weddingDoc of weddings.docs) {
      const weddingId = weddingDoc.id;
      const weddingData = weddingDoc.data();

      const budgetQuery = query(
        collection(db, 'weddings', weddingId, 'budget'),
        where('vendorId', '!=', null)
      );
      const budgetSnapshot = await getDocs(budgetQuery);

      budgetSnapshot.forEach(budgetDoc => {
        const budgetData = budgetDoc.data();
        allBudgetItems.push({
          id: budgetDoc.id,
          weddingId,
          weddingTitle: weddingData.title || weddingData.partnerNames || 'Unknown Wedding',
          weddingDate: weddingData.date,
          ...budgetData,
          createdAt: budgetData.createdAt?.toDate(),
          updatedAt: budgetData.updatedAt?.toDate()
        });
      });
    }

    return allBudgetItems;
  } catch (error) {
    console.error('Error getting budget items with vendors:', error);
    return [];
  }
};

// Get unpaid budget items grouped by vendor
export const getUnpaidBudgetsByVendor = async () => {
  try {
    const allBudgetItems = await getAllBudgetItemsWithVendors();

    // Filter unpaid items
    const unpaidItems = allBudgetItems.filter(item => !item.paidStatus || item.paidStatus === 'unpaid');

    // Group by vendorId
    const vendorGroups = {};
    unpaidItems.forEach(item => {
      const vendorId = item.vendorId;
      if (!vendorGroups[vendorId]) {
        vendorGroups[vendorId] = {
          vendorId,
          vendorName: item.vendor,
          items: [],
          totalAmount: 0
        };
      }
      vendorGroups[vendorId].items.push(item);
      vendorGroups[vendorId].totalAmount += (item.actual || 0);
    });

    // Convert to array
    return Object.values(vendorGroups);
  } catch (error) {
    console.error('Error getting unpaid budgets by vendor:', error);
    return [];
  }
};

// Generate payout from budget items
export const generatePayoutFromBudget = async (vendorId, budgetItemIds, payoutData) => {
  try {
    // Get vendor details
    const vendorDoc = await getDoc(doc(db, 'vendors', vendorId));
    const vendorData = vendorDoc.exists() ? vendorDoc.data() : {};

    // Calculate total amount from budget items
    let totalAmount = 0;
    const itemDetails = [];

    for (const itemId of budgetItemIds) {
      // Find the budget item across all weddings
      const weddings = await getDocs(collection(db, 'weddings'));

      for (const weddingDoc of weddings.docs) {
        const weddingId = weddingDoc.id;
        const budgetDoc = await getDoc(doc(db, 'weddings', weddingId, 'budget', itemId));

        if (budgetDoc.exists()) {
          const budgetData = budgetDoc.data();
          totalAmount += (budgetData.actual || 0);

          itemDetails.push({
            budgetItemId: itemId,
            weddingId,
            item: budgetData.item,
            service: budgetData.service,
            amount: budgetData.actual || 0,
            category: budgetData.category
          });
        }
      }
    }

    // Create the payout record
    const payoutRef = await addDoc(collection(db, 'vendor-payouts'), {
      vendorId,
      vendorName: vendorData.businessName || vendorData.name || payoutData.vendorName,
      vendorEmail: vendorData.email,
      category: vendorData.category,
      amount: totalAmount,
      budgetItems: itemDetails,
      budgetItemIds: budgetItemIds,
      status: 'pending',
      source: 'budget',
      notes: payoutData.notes || '',
      dueDate: payoutData.dueDate || serverTimestamp(),
      vendorPaymentInfo: vendorData.paymentInfo || null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    // Mark budget items as associated with this payout
    for (const itemId of budgetItemIds) {
      const weddings = await getDocs(collection(db, 'weddings'));

      for (const weddingDoc of weddings.docs) {
        const weddingId = weddingDoc.id;
        const budgetDocRef = doc(db, 'weddings', weddingId, 'budget', itemId);
        const budgetDoc = await getDoc(budgetDocRef);

        if (budgetDoc.exists()) {
          await updateDoc(budgetDocRef, {
            paidStatus: 'pending',
            payoutId: payoutRef.id,
            payoutCreatedAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
        }
      }
    }

    return payoutRef.id;
  } catch (error) {
    console.error('Error generating payout from budget:', error);
    throw error;
  }
};

// Mark budget items as paid when payout is confirmed
export const markBudgetItemsAsPaid = async (payoutId) => {
  try {
    // Get the payout to find associated budget items
    const payoutDoc = await getDoc(doc(db, 'vendor-payouts', payoutId));
    if (!payoutDoc.exists()) {
      throw new Error('Payout not found');
    }

    const payoutData = payoutDoc.data();
    const budgetItemIds = payoutData.budgetItemIds || [];

    // Update each budget item
    for (const itemId of budgetItemIds) {
      const weddings = await getDocs(collection(db, 'weddings'));

      for (const weddingDoc of weddings.docs) {
        const weddingId = weddingDoc.id;
        const budgetDocRef = doc(db, 'weddings', weddingId, 'budget', itemId);
        const budgetDoc = await getDoc(budgetDocRef);

        if (budgetDoc.exists()) {
          await updateDoc(budgetDocRef, {
            paidStatus: 'paid',
            paidAt: serverTimestamp(),
            payoutId,
            updatedAt: serverTimestamp()
          });
        }
      }
    }
  } catch (error) {
    console.error('Error marking budget items as paid:', error);
    throw error;
  }
};

// Update confirmVendorPayout to mark budget items as paid
export const confirmVendorPayoutWithBudgetUpdate = async (payoutId, confirmationData) => {
  try {
    // First confirm the payout
    await confirmVendorPayout(payoutId, confirmationData);

    // Then mark associated budget items as paid
    await markBudgetItemsAsPaid(payoutId);

    return { success: true };
  } catch (error) {
    console.error('Error confirming payout with budget update:', error);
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

// Calculate QR scan growth from historical data
const calculateScanGrowth = async (currentPeriodScans, period = 'month') => {
  try {
    const currentDate = new Date();
    let previousStartDate = new Date();
    let previousEndDate = new Date();

    switch (period) {
      case 'today':
        previousStartDate.setDate(currentDate.getDate() - 2);
        previousStartDate.setHours(0, 0, 0, 0);
        previousEndDate.setDate(currentDate.getDate() - 1);
        previousEndDate.setHours(23, 59, 59, 999);
        break;
      case 'week':
        previousStartDate.setDate(currentDate.getDate() - 14);
        previousEndDate.setDate(currentDate.getDate() - 7);
        break;
      case 'month':
      default:
        previousStartDate.setMonth(currentDate.getMonth() - 2);
        previousEndDate.setMonth(currentDate.getMonth() - 1);
    }

    const previousQuery = query(
      collection(db, 'qrScans'),
      where('scanTime', '>=', Timestamp.fromDate(previousStartDate)),
      where('scanTime', '<=', Timestamp.fromDate(previousEndDate))
    );
    const previousSnapshot = await getDocs(previousQuery);
    const previousScans = previousSnapshot.size;

    if (previousScans === 0) {
      return currentPeriodScans > 0 ? 100 : 0;
    }

    const growthPercentage = ((currentPeriodScans - previousScans) / previousScans) * 100;
    return Math.round(growthPercentage * 10) / 10;
  } catch (error) {
    console.error('Error calculating scan growth:', error);
    return 0;
  }
};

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

    // Calculate scan growth
    const scanGrowth = await calculateScanGrowth(totalScans, period);

    return {
      totalScans,
      uniqueGuests: uniqueGuests.size,
      activeWeddings: activeWeddingsSnapshot.size,
      topPerforming: topPerformingResolved,
      scanGrowth,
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

// SYSTEM SETTINGS MANAGEMENT

// Default system settings
const defaultSystemSettings = {
  general: {
    siteName: 'Kamba Weddings',
    siteDescription: 'Professional Wedding Planning Platform',
    maintenanceMode: false,
    allowRegistrations: true,
    defaultUserRole: 'planner',
    maxFileUploadSize: 10, // MB
    supportEmail: 'support@kambaweddings.com',
    companyAddress: 'Lusaka, Zambia',
  },
  security: {
    requireEmailVerification: true,
    passwordMinLength: 8,
    sessionTimeout: 30, // minutes
    maxLoginAttempts: 5,
    enableTwoFactor: false,
    allowedImageTypes: ['jpg', 'jpeg', 'png', 'webp'],
    maxPhotosPerWedding: 500,
  },
  wedding: {
    defaultPortalEnabled: true,
    defaultPhotoUploads: true,
    defaultPhotoViewing: true,
    defaultGuestCodeRequired: false,
    maxGuestsPerWedding: 1000,
    defaultSeasonalityFactor: 25,
    defaultRegion: 'inland',
  },
  moderation: {
    autoApprovePhotos: false,
    requirePhotoReview: true,
    maxPhotoReports: 3,
    enableContentFiltering: true,
    autoFlagKeywords: ['inappropriate', 'spam'],
  },
  backup: {
    autoBackupEnabled: true,
    backupFrequency: 'daily',
    retentionPeriod: 30, // days
    lastBackup: null,
    backupLocation: 'cloud',
  },
};

// Get system settings
export const getSystemSettings = async () => {
  try {
    const settingsDoc = await getDoc(doc(db, 'admin', 'systemSettings'));

    if (settingsDoc.exists()) {
      const data = settingsDoc.data();
      // Convert Firestore timestamp to Date if lastBackup exists
      if (data.backup?.lastBackup) {
        data.backup.lastBackup = data.backup.lastBackup.toDate();
      }
      return data;
    } else {
      // Initialize with defaults if doesn't exist
      await setDoc(doc(db, 'admin', 'systemSettings'), {
        ...defaultSystemSettings,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return defaultSystemSettings;
    }
  } catch (error) {
    console.error('Error getting system settings:', error);
    // Return defaults if error
    return defaultSystemSettings;
  }
};

// Update system settings
export const updateSystemSettings = async (settings, userId = null) => {
  try {
    const settingsRef = doc(db, 'admin', 'systemSettings');

    // Validate settings before saving
    const validatedSettings = validateSystemSettings(settings);

    await updateDoc(settingsRef, {
      ...validatedSettings,
      updatedAt: serverTimestamp(),
      updatedBy: userId
    });

    return { success: true };
  } catch (error) {
    console.error('Error updating system settings:', error);
    throw error;
  }
};

// Validate system settings
const validateSystemSettings = (settings) => {
  const validated = { ...settings };

  // General validation
  if (validated.general) {
    if (validated.general.maxFileUploadSize < 1 || validated.general.maxFileUploadSize > 100) {
      validated.general.maxFileUploadSize = 10;
    }
  }

  // Security validation
  if (validated.security) {
    if (validated.security.passwordMinLength < 6 || validated.security.passwordMinLength > 32) {
      validated.security.passwordMinLength = 8;
    }
    if (validated.security.sessionTimeout < 5 || validated.security.sessionTimeout > 480) {
      validated.security.sessionTimeout = 30;
    }
    if (validated.security.maxLoginAttempts < 3 || validated.security.maxLoginAttempts > 10) {
      validated.security.maxLoginAttempts = 5;
    }
    if (validated.security.maxPhotosPerWedding < 50 || validated.security.maxPhotosPerWedding > 2000) {
      validated.security.maxPhotosPerWedding = 500;
    }
  }

  // Wedding validation
  if (validated.wedding) {
    if (validated.wedding.maxGuestsPerWedding < 50 || validated.wedding.maxGuestsPerWedding > 5000) {
      validated.wedding.maxGuestsPerWedding = 1000;
    }
    if (validated.wedding.defaultSeasonalityFactor < 0 || validated.wedding.defaultSeasonalityFactor > 50) {
      validated.wedding.defaultSeasonalityFactor = 25;
    }
  }

  // Moderation validation
  if (validated.moderation) {
    if (validated.moderation.maxPhotoReports < 1 || validated.moderation.maxPhotoReports > 10) {
      validated.moderation.maxPhotoReports = 3;
    }
  }

  // Backup validation
  if (validated.backup) {
    if (validated.backup.retentionPeriod < 7 || validated.backup.retentionPeriod > 365) {
      validated.backup.retentionPeriod = 30;
    }
  }

  return validated;
};

// Reset system settings to defaults
export const resetSystemSettings = async (userId = null) => {
  try {
    const settingsRef = doc(db, 'admin', 'systemSettings');

    await updateDoc(settingsRef, {
      ...defaultSystemSettings,
      updatedAt: serverTimestamp(),
      updatedBy: userId,
      resetAt: serverTimestamp()
    });

    return { success: true };
  } catch (error) {
    console.error('Error resetting system settings:', error);
    throw error;
  }
};
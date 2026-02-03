import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  collection,
  getDocs,
  writeBatch
} from 'firebase/firestore';
import { db } from './config';

// Initialize onboarding for new user
export const initializeOnboarding = async (userId) => {
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    onboarding: {
      completed: false,
      startedAt: serverTimestamp(),
      completedAt: null,
      plannerType: null,
      skippedSteps: [],
      currentStep: 0,
      lastUpdatedAt: serverTimestamp()
    }
  });
};

// Check if user needs onboarding
export const checkOnboardingStatus = async (userId) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      return { needsOnboarding: true, onboarding: null };
    }

    const data = userDoc.data();
    const onboarding = data.onboarding;

    // User needs onboarding if:
    // 1. No onboarding object exists
    // 2. onboarding.completed is false
    // 3. onboarding.plannerType is null
    const needsOnboarding = !onboarding ||
                            !onboarding.completed ||
                            !onboarding.plannerType;

    // Calculate incomplete steps
    const incompleteSteps = [];
    if (onboarding && onboarding.skippedSteps) {
      incompleteSteps.push(...onboarding.skippedSteps);
    }

    return {
      needsOnboarding,
      onboarding: onboarding || null,
      incompleteSteps,
      plannerType: onboarding?.plannerType || null
    };
  } catch (error) {
    console.error('Error checking onboarding status:', error);
    return { needsOnboarding: true, onboarding: null, incompleteSteps: [] };
  }
};

// Update onboarding progress
export const updateOnboardingProgress = async (userId, data) => {
  try {
    const userRef = doc(db, 'users', userId);
    const updateData = {
      'onboarding.lastUpdatedAt': serverTimestamp()
    };

    if (data.currentStep !== undefined) {
      updateData['onboarding.currentStep'] = data.currentStep;
    }
    if (data.plannerType !== undefined) {
      updateData['onboarding.plannerType'] = data.plannerType;
    }
    if (data.skippedSteps !== undefined) {
      updateData['onboarding.skippedSteps'] = data.skippedSteps;
    }

    await updateDoc(userRef, updateData);
    return { success: true };
  } catch (error) {
    console.error('Error updating onboarding progress:', error);
    return { success: false, error: error.message };
  }
};

// Complete onboarding
export const completeOnboarding = async (userId) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      'onboarding.completed': true,
      'onboarding.completedAt': serverTimestamp(),
      'onboarding.lastUpdatedAt': serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error completing onboarding:', error);
    return { success: false, error: error.message };
  }
};

// Update user profile basics
export const updateUserProfile = async (userId, profileData) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      profile: profileData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating user profile:', error);
    return { success: false, error: error.message };
  }
};

// ==================== PLANNER PROFILE OPERATIONS ====================

// Create planner profile (for full-time planners)
export const createPlannerProfile = async (userId, profileData = {}) => {
  try {
    const profileRef = doc(db, 'plannerProfiles', userId);
    await setDoc(profileRef, {
      userId,
      isPublic: false,
      publishedAt: null,
      business: {
        name: '',
        tagline: '',
        logo: '',
        email: '',
        phone: '',
        whatsapp: '',
        website: '',
        address: {
          street: '',
          city: '',
          region: '',
          country: 'Zambia'
        },
        bio: '',
        yearsInBusiness: 0,
        foundedYear: new Date().getFullYear(),
        ...profileData.business
      },
      services: {
        packages: [],
        specialties: [],
        regions: [],
        averageBudgetRange: {
          min: 0,
          max: 0
        },
        ...profileData.services
      },
      portfolio: {
        photos: [],
        testimonials: [],
        weddingsCompleted: 0,
        featuredWedding: null,
        ...profileData.portfolio
      },
      stats: {
        profileViews: 0,
        inquiries: 0,
        lastActive: serverTimestamp()
      },
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error creating planner profile:', error);
    return { success: false, error: error.message };
  }
};

// Get planner profile
export const getPlannerProfile = async (userId) => {
  try {
    const profileRef = doc(db, 'plannerProfiles', userId);
    const profileDoc = await getDoc(profileRef);

    if (!profileDoc.exists()) {
      return null;
    }

    return { id: profileDoc.id, ...profileDoc.data() };
  } catch (error) {
    console.error('Error getting planner profile:', error);
    return null;
  }
};

// Update planner profile section
export const updatePlannerProfileSection = async (userId, section, data) => {
  try {
    const profileRef = doc(db, 'plannerProfiles', userId);
    await updateDoc(profileRef, {
      [section]: data,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating planner profile section:', error);
    return { success: false, error: error.message };
  }
};

// Update entire planner profile
export const updatePlannerProfile = async (userId, profileData) => {
  try {
    const profileRef = doc(db, 'plannerProfiles', userId);
    await updateDoc(profileRef, {
      ...profileData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating planner profile:', error);
    return { success: false, error: error.message };
  }
};

// Publish/unpublish planner profile
export const toggleProfilePublished = async (userId, isPublic) => {
  try {
    const profileRef = doc(db, 'plannerProfiles', userId);
    await updateDoc(profileRef, {
      isPublic,
      publishedAt: isPublic ? serverTimestamp() : null,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error toggling profile published:', error);
    return { success: false, error: error.message };
  }
};

// Add service package
export const addServicePackage = async (userId, packageData) => {
  try {
    const profileRef = doc(db, 'plannerProfiles', userId);
    const profile = await getPlannerProfile(userId);

    if (!profile) {
      return { success: false, error: 'Profile not found' };
    }

    const newPackage = {
      id: `pkg_${Date.now()}`,
      ...packageData,
      createdAt: new Date().toISOString()
    };

    const updatedPackages = [...(profile.services?.packages || []), newPackage];

    await updateDoc(profileRef, {
      'services.packages': updatedPackages,
      updatedAt: serverTimestamp()
    });

    return { success: true, package: newPackage };
  } catch (error) {
    console.error('Error adding service package:', error);
    return { success: false, error: error.message };
  }
};

// Add portfolio photo
export const addPortfolioPhoto = async (userId, photoData) => {
  try {
    const profileRef = doc(db, 'plannerProfiles', userId);
    const profile = await getPlannerProfile(userId);

    if (!profile) {
      return { success: false, error: 'Profile not found' };
    }

    const newPhoto = {
      id: `photo_${Date.now()}`,
      ...photoData,
      uploadedAt: new Date().toISOString()
    };

    const updatedPhotos = [...(profile.portfolio?.photos || []), newPhoto];

    await updateDoc(profileRef, {
      'portfolio.photos': updatedPhotos,
      updatedAt: serverTimestamp()
    });

    return { success: true, photo: newPhoto };
  } catch (error) {
    console.error('Error adding portfolio photo:', error);
    return { success: false, error: error.message };
  }
};

// Add testimonial
export const addTestimonial = async (userId, testimonialData) => {
  try {
    const profileRef = doc(db, 'plannerProfiles', userId);
    const profile = await getPlannerProfile(userId);

    if (!profile) {
      return { success: false, error: 'Profile not found' };
    }

    const newTestimonial = {
      id: `test_${Date.now()}`,
      ...testimonialData,
      isPublic: true,
      createdAt: new Date().toISOString()
    };

    const updatedTestimonials = [...(profile.portfolio?.testimonials || []), newTestimonial];

    await updateDoc(profileRef, {
      'portfolio.testimonials': updatedTestimonials,
      updatedAt: serverTimestamp()
    });

    return { success: true, testimonial: newTestimonial };
  } catch (error) {
    console.error('Error adding testimonial:', error);
    return { success: false, error: error.message };
  }
};

// ==================== MIGRATION ====================

// Migration script for existing users (run once)
export const migrateExistingUsers = async () => {
  try {
    const usersRef = collection(db, 'users');
    const usersSnapshot = await getDocs(usersRef);

    const batch = writeBatch(db);
    let migratedCount = 0;

    usersSnapshot.forEach((userDoc) => {
      const userData = userDoc.data();

      // Skip if already has onboarding data
      if (userData.onboarding) return;

      // Set default onboarding for existing users
      batch.update(userDoc.ref, {
        onboarding: {
          completed: true,
          startedAt: userData.createdAt || serverTimestamp(),
          completedAt: userData.createdAt || serverTimestamp(),
          plannerType: 'one_time',
          skippedSteps: [],
          currentStep: -1,
          lastUpdatedAt: serverTimestamp()
        }
      });
      migratedCount++;
    });

    if (migratedCount > 0) {
      await batch.commit();
    }

    return { success: true, migratedCount };
  } catch (error) {
    console.error('Error migrating existing users:', error);
    return { success: false, error: error.message };
  }
};

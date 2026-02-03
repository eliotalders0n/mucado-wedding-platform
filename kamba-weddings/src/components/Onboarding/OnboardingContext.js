import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  checkOnboardingStatus,
  updateOnboardingProgress,
  completeOnboarding as completeOnboardingApi,
  createPlannerProfile,
  getPlannerProfile,
  updateUserProfile
} from '../../firebase/onboardingFirestore';

const OnboardingContext = createContext();

export const useOnboardingContext = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboardingContext must be used within OnboardingProvider');
  }
  return context;
};

export const OnboardingProvider = ({ children }) => {
  const { currentUser } = useAuth();

  const [state, setState] = useState({
    isLoading: true,
    showWizard: false,
    needsOnboarding: false,
    onboardingData: null,
    plannerProfile: null,
    incompleteSteps: [],
    plannerType: null
  });

  // Load onboarding status when user changes
  const loadOnboardingStatus = useCallback(async (userId) => {
    if (!userId) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        needsOnboarding: false,
        showWizard: false
      }));
      return;
    }

    try {
      const status = await checkOnboardingStatus(userId);
      const profile = status.plannerType === 'full_time'
        ? await getPlannerProfile(userId)
        : null;

      setState(prev => ({
        ...prev,
        isLoading: false,
        needsOnboarding: status.needsOnboarding,
        showWizard: status.needsOnboarding,
        onboardingData: status.onboarding,
        plannerProfile: profile,
        incompleteSteps: status.incompleteSteps || [],
        plannerType: status.plannerType
      }));
    } catch (error) {
      console.error('Error loading onboarding status:', error);
      setState(prev => ({
        ...prev,
        isLoading: false,
        needsOnboarding: false,
        showWizard: false
      }));
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      loadOnboardingStatus(currentUser.uid);
    } else {
      setState(prev => ({
        ...prev,
        isLoading: false,
        needsOnboarding: false,
        showWizard: false,
        onboardingData: null,
        plannerProfile: null
      }));
    }
  }, [currentUser, loadOnboardingStatus]);

  // Update onboarding progress
  const saveProgress = async (data) => {
    if (!currentUser) return { success: false };

    const result = await updateOnboardingProgress(currentUser.uid, data);

    if (result.success) {
      setState(prev => ({
        ...prev,
        onboardingData: {
          ...prev.onboardingData,
          ...data
        },
        plannerType: data.plannerType || prev.plannerType,
        incompleteSteps: data.skippedSteps || prev.incompleteSteps
      }));
    }

    return result;
  };

  // Set planner type and create profile if full-time
  const setPlannerType = async (type) => {
    if (!currentUser) return { success: false };

    const result = await updateOnboardingProgress(currentUser.uid, {
      plannerType: type
    });

    if (result.success && type === 'full_time') {
      // Create planner profile for full-time planners
      await createPlannerProfile(currentUser.uid);
      const profile = await getPlannerProfile(currentUser.uid);
      setState(prev => ({
        ...prev,
        plannerType: type,
        plannerProfile: profile
      }));
    } else if (result.success) {
      setState(prev => ({
        ...prev,
        plannerType: type
      }));
    }

    return result;
  };

  // Save profile basics
  const saveProfileBasics = async (profileData) => {
    if (!currentUser) return { success: false };
    return await updateUserProfile(currentUser.uid, profileData);
  };

  // Complete onboarding
  const completeOnboarding = async () => {
    if (!currentUser) return { success: false };

    const result = await completeOnboardingApi(currentUser.uid);

    if (result.success) {
      setState(prev => ({
        ...prev,
        needsOnboarding: false,
        showWizard: false,
        onboardingData: {
          ...prev.onboardingData,
          completed: true
        }
      }));
    }

    return result;
  };

  // Open wizard manually (for completing skipped steps)
  const openWizard = (startStep = 0) => {
    setState(prev => ({
      ...prev,
      showWizard: true
    }));
  };

  // Close wizard
  const closeWizard = () => {
    setState(prev => ({
      ...prev,
      showWizard: false
    }));
  };

  // Refresh onboarding status
  const refresh = async () => {
    if (currentUser) {
      await loadOnboardingStatus(currentUser.uid);
    }
  };

  const value = {
    ...state,
    saveProgress,
    setPlannerType,
    saveProfileBasics,
    completeOnboarding,
    openWizard,
    closeWizard,
    refresh
  };

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
};

export default OnboardingContext;

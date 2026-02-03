import { useMemo } from 'react';
import { useOnboardingContext } from '../OnboardingContext';

// Step definitions
const BASE_STEPS = [
  { id: 'welcome', name: 'Welcome', required: false, skippable: false },
  { id: 'plannerType', name: 'Planner Type', required: true, skippable: false },
  { id: 'profileBasics', name: 'Profile Basics', required: false, skippable: true }
];

const FULL_TIME_STEPS = [
  { id: 'businessInfo', name: 'Business Info', required: false, skippable: true },
  { id: 'services', name: 'Services', required: false, skippable: true },
  { id: 'portfolio', name: 'Portfolio', required: false, skippable: true }
];

const COMPLETION_STEP = { id: 'completion', name: 'Completion', required: false, skippable: false };

export const useOnboarding = () => {
  const context = useOnboardingContext();

  // Get steps based on planner type
  const steps = useMemo(() => {
    const allSteps = [...BASE_STEPS];

    if (context.plannerType === 'full_time') {
      allSteps.push(...FULL_TIME_STEPS);
    }

    allSteps.push(COMPLETION_STEP);

    return allSteps;
  }, [context.plannerType]);

  // Get step index by id
  const getStepIndex = (stepId) => {
    return steps.findIndex(s => s.id === stepId);
  };

  // Get step by index
  const getStep = (index) => {
    return steps[index] || null;
  };

  // Check if step is required
  const isStepRequired = (stepId) => {
    const step = steps.find(s => s.id === stepId);
    return step?.required || false;
  };

  // Check if step can be skipped
  const canSkipStep = (stepId) => {
    const step = steps.find(s => s.id === stepId);
    return step?.skippable || false;
  };

  // Check if step was skipped
  const wasStepSkipped = (stepId) => {
    return context.incompleteSteps?.includes(stepId) || false;
  };

  // Get total step count
  const totalSteps = steps.length;

  // Calculate progress percentage
  const getProgressPercentage = (currentStep) => {
    if (totalSteps <= 1) return 100;
    return Math.round((currentStep / (totalSteps - 1)) * 100);
  };

  // Get incomplete steps that can be completed
  const getIncompleteSteps = () => {
    return context.incompleteSteps
      .map(stepId => steps.find(s => s.id === stepId))
      .filter(Boolean);
  };

  // Check if user has completed required steps
  const hasCompletedRequiredSteps = () => {
    const requiredSteps = steps.filter(s => s.required);
    return requiredSteps.every(step => {
      if (step.id === 'plannerType') {
        return !!context.plannerType;
      }
      return true;
    });
  };

  return {
    // State from context
    isLoading: context.isLoading,
    showWizard: context.showWizard,
    needsOnboarding: context.needsOnboarding,
    plannerType: context.plannerType,
    plannerProfile: context.plannerProfile,
    incompleteSteps: context.incompleteSteps,
    onboardingData: context.onboardingData,

    // Actions from context
    saveProgress: context.saveProgress,
    setPlannerType: context.setPlannerType,
    saveProfileBasics: context.saveProfileBasics,
    completeOnboarding: context.completeOnboarding,
    openWizard: context.openWizard,
    closeWizard: context.closeWizard,
    refresh: context.refresh,

    // Step helpers
    steps,
    totalSteps,
    getStepIndex,
    getStep,
    isStepRequired,
    canSkipStep,
    wasStepSkipped,
    getProgressPercentage,
    getIncompleteSteps,
    hasCompletedRequiredSteps
  };
};

export default useOnboarding;

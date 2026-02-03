import { useState, useEffect } from 'react';
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Box,
  useToast
} from '@chakra-ui/react';
import { useOnboarding } from './hooks/useOnboarding';
import StepIndicator from './components/StepIndicator';

// Step components
import WelcomeStep from './steps/WelcomeStep';
import PlannerTypeStep from './steps/PlannerTypeStep';
import ProfileBasicsStep from './steps/ProfileBasicsStep';
import BusinessInfoStep from './steps/BusinessInfoStep';
import ServicesStep from './steps/ServicesStep';
import PortfolioStep from './steps/PortfolioStep';
import CompletionStep from './steps/CompletionStep';

import { updatePlannerProfileSection } from '../../firebase/onboardingFirestore';
import { useAuth } from '../../contexts/AuthContext';

const OnboardingWizard = ({ isOpen, onClose }) => {
  const { currentUser } = useAuth();
  const {
    plannerType,
    setPlannerType,
    saveProfileBasics,
    saveProgress,
    completeOnboarding,
    steps,
    canSkipStep,
    closeWizard
  } = useOnboarding();

  const [currentStep, setCurrentStep] = useState(0);
  const [skippedSteps, setSkippedSteps] = useState([]);
  const toast = useToast();

  // Reset step when wizard opens
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
      setSkippedSteps([]);
    }
  }, [isOpen]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
      saveProgress({
        currentStep: currentStep + 1,
        skippedSteps
      });
    }
  };

  const handleSkip = () => {
    const currentStepId = steps[currentStep]?.id;
    if (currentStepId && canSkipStep(currentStepId)) {
      const newSkipped = [...skippedSteps, currentStepId];
      setSkippedSteps(newSkipped);
      saveProgress({
        currentStep: currentStep + 1,
        skippedSteps: newSkipped
      });
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleSelectPlannerType = async (type) => {
    await setPlannerType(type);
  };

  const handleSaveProfileBasics = async (data) => {
    await saveProfileBasics(data);
  };

  const handleSaveBusinessInfo = async (data) => {
    if (!currentUser) return;
    await updatePlannerProfileSection(currentUser.uid, 'business', data.business);
  };

  const handleSaveServices = async (data) => {
    if (!currentUser) return;
    await updatePlannerProfileSection(currentUser.uid, 'services', data.services);
  };

  const handleSavePortfolio = async (data) => {
    if (!currentUser) return;
    await updatePlannerProfileSection(currentUser.uid, 'portfolio', data.portfolio);
  };

  const handleComplete = async () => {
    await completeOnboarding();
    toast({
      title: 'Setup complete!',
      description: 'Welcome to Kamba Weddings',
      status: 'success',
      duration: 3000
    });
    closeWizard();
    if (onClose) onClose();
  };

  const handleClose = () => {
    // Only allow close if planner type is selected
    if (plannerType) {
      closeWizard();
      if (onClose) onClose();
    }
  };

  const renderStep = () => {
    const step = steps[currentStep];
    if (!step) return null;

    switch (step.id) {
      case 'welcome':
        return <WelcomeStep onNext={handleNext} />;

      case 'plannerType':
        return (
          <PlannerTypeStep
            onNext={handleNext}
            onSelect={handleSelectPlannerType}
            initialValue={plannerType}
          />
        );

      case 'profileBasics':
        return (
          <ProfileBasicsStep
            onNext={handleNext}
            onSkip={handleSkip}
            onSave={handleSaveProfileBasics}
            plannerType={plannerType}
            canSkip={canSkipStep('profileBasics')}
          />
        );

      case 'businessInfo':
        return (
          <BusinessInfoStep
            onNext={handleNext}
            onSkip={handleSkip}
            onSave={handleSaveBusinessInfo}
            canSkip={canSkipStep('businessInfo')}
          />
        );

      case 'services':
        return (
          <ServicesStep
            onNext={handleNext}
            onSkip={handleSkip}
            onSave={handleSaveServices}
            canSkip={canSkipStep('services')}
          />
        );

      case 'portfolio':
        return (
          <PortfolioStep
            onNext={handleNext}
            onSkip={handleSkip}
            onSave={handleSavePortfolio}
            canSkip={canSkipStep('portfolio')}
          />
        );

      case 'completion':
        return (
          <CompletionStep
            onComplete={handleComplete}
            skippedSteps={skippedSteps}
            plannerType={plannerType}
          />
        );

      default:
        return null;
    }
  };

  // Don't show close button on required steps
  const canClose = plannerType !== null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      size="2xl"
      closeOnOverlayClick={canClose}
      closeOnEsc={canClose}
      isCentered
    >
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(4px)" />
      <ModalContent maxH="90vh" overflow="hidden">
        <ModalHeader borderBottomWidth="1px" pb={4}>
          <Box>
            <StepIndicator
              steps={steps}
              currentStep={currentStep}
              skippedSteps={skippedSteps}
            />
          </Box>
        </ModalHeader>

        {canClose && <ModalCloseButton />}

        <ModalBody overflowY="auto" p={0}>
          {renderStep()}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default OnboardingWizard;

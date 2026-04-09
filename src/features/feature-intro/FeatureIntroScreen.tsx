import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { useFeatureIntroStore } from './store/feature-intro.store';
import { FeatureIntroHeader } from './components/FeatureIntroHeader';
import { Stepper } from '@/components/Stepper';
import { Button } from '@/components/Button';

import UnlockArchievementStep from './screens/UnlockArchievementStep';
import ImproveStep from './screens/ImproveStep';
import TrackStep from './screens/TrackStep';

export default function FeatureIntroScreen() {
  const router = useRouter();

  const currentStep = useFeatureIntroStore((s) => s.currentStep);
  const nextStep = useFeatureIntroStore((s) => s.nextStep);

  const steps = [TrackStep, ImproveStep, UnlockArchievementStep];
  const CurrentStep = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  const handleFinish = () => {
    router.replace('/login');
  };

  const handleNext = () => {
    if (isLastStep) {
      handleFinish();
    } else {
      nextStep();
    }
  };

  const handleSkip = () => {
    handleFinish();
  };

  return (
    <SafeAreaView className="flex-1 px-12">
      <FeatureIntroHeader />
      <View className="flex-1 items-center justify-start pt-8 relative">
        <CurrentStep />
        <View className="mb-20">
          <Stepper steps={steps.length} currentStep={currentStep} />
        </View>
      </View>
      <View className="w-full gap-4 pb-14">
        <Button title="Próximo" variant="primary" onPress={handleNext} />
        <Button title="Pular" variant="secondary" onPress={handleSkip} />
      </View>
    </SafeAreaView>
  );
}

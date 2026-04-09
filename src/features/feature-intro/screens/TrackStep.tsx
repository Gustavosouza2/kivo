import { Play } from 'lucide-react-native';
import { View } from 'react-native';

import { useFeatureIntroStore } from '@/features/feature-intro/store/feature-intro.store';
import { FeatureSlide } from '@/features/feature-intro/components/FeatureSlide';

export default function TrackStep() {
  const { currentStep, steps } = useFeatureIntroStore();

  return (
    <View className="flex-1 items-center justify-center">
      <FeatureSlide
        icon={Play}
        step={steps}
        currentStep={currentStep}
        title="Acompanhe cada passo"
        description="Registe as suas corridas com precisão. Acompanhe a distância e o tempo em tempo real"
      />
    </View>
  );
}

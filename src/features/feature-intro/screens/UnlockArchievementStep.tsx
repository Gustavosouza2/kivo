import { Award } from 'lucide-react-native';
import { View } from 'react-native';

import { useFeatureIntroStore } from '@/features/feature-intro/store/feature-intro.store';
import { FeatureSlide } from '@/features/feature-intro/components/FeatureSlide';

export default function UnlockArchievementStep() {
  const { currentStep, steps } = useFeatureIntroStore();

  return (
    <View className="flex-1 items-center justify-center">
      <FeatureSlide
        icon={Award}
        step={steps}
        currentStep={currentStep}
        title="Desbloqueie Conquistas"
        description="Comemora os teus marcos e ganha emblemas à medida que superas os teus limites todos os dias."
      />
    </View>
  );
}

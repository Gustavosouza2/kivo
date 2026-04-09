import { TrendingUp } from 'lucide-react-native';
import { View } from 'react-native';

import { useFeatureIntroStore } from '@/features/feature-intro/store/feature-intro.store';
import { FeatureSlide } from '@/features/feature-intro/components/FeatureSlide';

export default function ImproveStep() {
  const { currentStep, steps } = useFeatureIntroStore();

  return (
    <View className="flex-1 items-center justify-center">
      <FeatureSlide
        step={steps}
        icon={TrendingUp}
        currentStep={currentStep}
        title="Melhore o seu desempenho"
        description="Analise o seu progresso com estatísticas detalhadas e gráficos semanais para atingir os seus objetivos."
      />
    </View>
  );
}

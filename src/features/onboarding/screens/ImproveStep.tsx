import { TrendingUp } from "lucide-react-native";
import { View } from "react-native";

import { useOnboardingStore } from "@/features/onboarding/store/onboarding.store";
import { FeatureSlide } from "@/features/onboarding/components/FeatureSlide";

export default function ImproveStep() {
  const { currentStep, steps } = useOnboardingStore();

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

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { Play, TrendingUp, Award } from "lucide-react-native";

import { useFeatureIntroStore } from "@/store/featureIntro.store";
import { Button } from "@/components/ui/button/Button";
import { Stepper } from "@/components/ui/stepper/Stepper";
import { IntroSlide } from "./IntroSlide";

const SLIDES = [
  {
    icon: Play,
    title: "Acompanhe cada passo",
    description:
      "Registe as suas corridas com precisão. Acompanhe a distância e o tempo em tempo real",
  },
  {
    icon: TrendingUp,
    title: "Melhore o seu desempenho",
    description:
      "Analise o seu progresso com estatísticas detalhadas e gráficos semanais para atingir os seus objetivos.",
  },
  {
    icon: Award,
    title: "Desbloqueie Conquistas",
    description:
      "Comemora os teus marcos e ganha emblemas à medida que superas os teus limites todos os dias.",
  },
];

export default function IntroScreen() {
  const router = useRouter();

  const currentStep = useFeatureIntroStore((s) => s.currentStep);
  const nextStep = useFeatureIntroStore((s) => s.nextStep);

  const isLastStep = currentStep === SLIDES.length - 1;
  const { icon: Icon, title, description } = SLIDES[currentStep];

  const handleFinish = () => {
    router.replace("/login");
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
      <View className="w-full pt-4">
        <View className="w-14 h-14 bg-primary/20 rounded-full items-center justify-center">
          <View className="w-10 h-10" />
        </View>
      </View>

      <View className="flex-1 items-center justify-start pt-8 relative">
        <IntroSlide icon={Icon} title={title} description={description} />
        <View className="mb-20">
          <Stepper steps={SLIDES.length} currentStep={currentStep} />
        </View>
      </View>

      <View className="w-full gap-4 pb-14">
        <Button title="Próximo" variant="primary" onPress={handleNext} />
        <Button title="Pular" variant="secondary" onPress={handleSkip} />
      </View>
    </SafeAreaView>
  );
}

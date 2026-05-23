import { useRouter } from "expo-router";
import { Award, Play, TrendingUp } from "lucide-react-native";
import { Vibration, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "@/components/ui/button/Button";
import { Stepper } from "@/components/ui/stepper/Stepper";
import { auth } from "@/services/firebase";
import { markFeatureIntroSeen } from "@/services/session";
import { useFeatureIntroStore } from "@/store/featureIntro.store";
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

  const handleFinish = async () => {
    Vibration.vibrate(2000);
    await markFeatureIntroSeen();
    router.replace(auth.currentUser ? "/home" : "/login");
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
      <View className="flex-1 items-center justify-start pt-8 relative">
        <IntroSlide icon={Icon} title={title} description={description} />
        <View className="mb-20">
          <Stepper steps={SLIDES.length} currentStep={currentStep} />
        </View>
      </View>
      <View className="w-full gap-4 pb-14">
        <Button title="Próximo" variant="primary" onPress={handleNext} />
        <Button
          title="Pular"
          variant="secondary"
          onPress={handleSkip}
          testID="intro-skip-button"
        />
      </View>
    </SafeAreaView>
  );
}

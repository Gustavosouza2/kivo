import { useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useCallback } from "react";
import { Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Stepper } from "@/components/ui/stepper/Stepper";
import { useOnboardingStore } from "@/store/onboarding.store";

import { AccountStep } from "./steps/AccountStep";
import { BodyMetricsStep } from "./steps/BodyMetricsStep";
import { GoalsStep } from "./steps/GoalsStep";

const STEPS = ["account", "bodyMetrics", "goals"] as const;

export function SignUpScreen() {
  const router = useRouter();

  const { nextStep, currentStep, previousStep, data, updateData, reset } =
    useOnboardingStore();

  const currentStepIndex = STEPS.indexOf(currentStep);
  const isFirstStep = currentStepIndex === 0;

  const handleBack = useCallback(() => {
    if (isFirstStep) {
      router.back();
      reset();
      return;
    }
    previousStep();
  }, [isFirstStep, previousStep, router, reset]);

  const renderStep = {
    account: (
      <AccountStep onNext={nextStep} data={data} updateData={updateData} />
    ),
    bodyMetrics: (
      <BodyMetricsStep onNext={nextStep} data={data} updateData={updateData} />
    ),
    goals: <GoalsStep data={data} updateData={updateData} reset={reset} />,
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 px-6 py-4">
        <View className="flex-row items-center mb-6">
          <Pressable
            onPress={handleBack}
            testID="onboarding-back-button"
            className="w-10 h-10 items-center justify-center"
          >
            <ArrowLeft size={24} color="#FFF" />
          </Pressable>

          <View className="flex-1 items-center mr-10">
            <Stepper
              steps={STEPS.length}
              testID="onboarding-stepper"
              currentStep={currentStepIndex}
            />
          </View>
        </View>

        <View className="flex-1">{renderStep[currentStep]}</View>
      </View>
    </SafeAreaView>
  );
}

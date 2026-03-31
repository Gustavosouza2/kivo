import { KeyboardAvoidingView, Pressable, Platform, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft } from "lucide-react-native";
import { useRouter } from "expo-router";

import { Stepper } from "@/components/Stepper";

import { useSignupStore } from "../store/signup.store";
import { PasswordStep } from "../steps/PasswordStep";
import { EmailStep } from "../steps/EmailStep";
import { NameStep } from "../steps/NameStep";
import { Button } from "@/components/Button";

const STEPS = ["name", "email", "password"] as const;

export function SignUpScreen() {
  const router = useRouter();
  const { currentStep, nextStep, previousStep, data, updateData } =
    useSignupStore();

  const currentStepIndex = STEPS.indexOf(currentStep);
  const isFirstStep = currentStepIndex === 0;
  const isSecondSteo = currentStepIndex === 1;
  const isLastStep = currentStepIndex === STEPS.length - 1;

  const handleBack = () => {
    if (isFirstStep) router.back();
    else previousStep();
  };

  const handleNext = () => {
    if (isFirstStep) {
      nextStep();
    }

    if (isSecondSteo) {
      nextStep();
    }

    if (isLastStep) {
      console.log("Registration data:", data);
      router.push("/login");
    }
  };

  const renderStep: Record<string, React.JSX.Element> = {
    name: (
      <NameStep value={data.name} onChange={(name) => updateData({ name })} />
    ),
    email: (
      <EmailStep
        value={data.email}
        onChange={(email) => updateData({ email })}
      />
    ),
    password: (
      <PasswordStep
        value={data.password}
        onChange={(password) => updateData({ password })}
      />
    ),
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <View className="flex-1 px-6 py-4">
          <View className="flex-row items-center mb-6">
            <Pressable
              onPress={handleBack}
              className="w-10 h-10 items-center justify-center"
            >
              <ArrowLeft size={24} color="#FFF" />
            </Pressable>
          </View>

          <View className="flex-1 justify-center">
            {renderStep[currentStep]}
          </View>

          <View className="pb-6">
            <View className="items-center gap-10">
              <Stepper currentStep={currentStepIndex} steps={STEPS.length} />
              <Button
                title={isLastStep ? "Criar conta" : "Continuar"}
                variant="primary"
                onPress={handleNext}
              />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

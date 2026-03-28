import { KeyboardAvoidingView, Platform, Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft } from "lucide-react-native";
import { useRouter } from "expo-router";

import { Stepper } from "@/components/Stepper";

import { useSignupStore } from "../store/signup.store";
import { PasswordStep } from "../steps/PasswordStep";
import { EmailStep } from "../steps/EmailStep";
import { NameStep } from "../steps/NameStep";

const STEPS = ["name", "email", "password"] as const;

export function SignUpScreen() {
  const router = useRouter();
  const { currentStep, nextStep, previousStep, data, updateData } =
    useSignupStore();

  const currentStepIndex = STEPS.indexOf(currentStep as (typeof STEPS)[number]);
  const isFirstStep = currentStepIndex === 0;

  const handleBack = () => {
    if (isFirstStep) {
      router.back();
    } else {
      previousStep();
    }
  };

  const handleNext = () => {
    nextStep();
  };

  const handleSubmit = () => {
    console.log("Registration data:", data);
    router.push("/login");
  };

  const renderStep = () => {
    switch (currentStep) {
      case "name":
        return (
          <NameStep
            value={data.name}
            onNext={handleNext}
            onChange={(name) => updateData({ name })}
          />
        );
      case "email":
        return (
          <EmailStep
            value={data.email}
            onNext={handleNext}
            onChange={(email) => updateData({ email })}
          />
        );
      case "password":
        return (
          <PasswordStep
            value={data.password}
            onSubmit={handleSubmit}
            onChange={(password) => updateData({ password })}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="flex-1 px-6 py-4">
          <View className="flex-row items-center mb-6">
            <Pressable
              onPress={handleBack}
              className="w-10 h-10 items-center justify-center"
            >
              <ArrowLeft size={24} color="#FFFF" />
            </Pressable>
          </View>

          <View className="flex-1 flex-col relative">
            {renderStep()}
            <View className="absolute bottom-32 right-44">
              <Stepper currentStep={currentStepIndex} steps={STEPS.length} />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

import { useAuthActions } from "@convex-dev/auth/react";
import { ArrowLeft } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useTransition } from "react";
import {
  View,
  Platform,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/Button";
import { Stepper } from "@/components/Stepper";

import { EmailStep } from "../steps/EmailStep";
import { NameStep } from "../steps/NameStep";
import { PasswordStep } from "../steps/PasswordStep";
import { useSignupStore } from "../store/signup.store";

const STEPS = ["name", "email", "password"] as const;

export function SignUpScreen() {
  const router = useRouter();

  const { signIn } = useAuthActions();
  const {
    data,
    nextStep,
    updateData,
    currentStep,
    isStepValid,
    previousStep,
    setStepValidity,
  } = useSignupStore();

  const [isPending, startTransition] = useTransition();

  const currentStepIndex = STEPS.indexOf(currentStep);
  const isFirstStep = currentStepIndex === 0;
  const isSecondStep = currentStepIndex === 1;
  const isLastStep = currentStepIndex === STEPS.length - 1;

  const handleBack = () => {
    if (isFirstStep) router.back();
    else previousStep();
  };

  const handleNext = () => {
    if (isFirstStep || isSecondStep) {
      nextStep();
      return;
    }

    startTransition(() => {
      async () => {
        try {
          await signIn("password", {
            email: data.email,
            password: data.password,
          });
          router.replace("/");
        } catch (error) {
          console.log(error);
        }
      };
    });
  };

  const renderStep: Record<string, React.JSX.Element> = {
    name: (
      <NameStep
        value={data.name}
        onValidityChange={setStepValidity}
        onChange={(name) => updateData({ name })}
      />
    ),
    email: (
      <EmailStep
        value={data.email}
        onValidityChange={setStepValidity}
        onChange={(email) => updateData({ email })}
      />
    ),
    password: (
      <PasswordStep
        value={data.password}
        onValidityChange={setStepValidity}
        onChange={(password) => updateData({ password })}
      />
    ),
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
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
          </View>
        </ScrollView>

        <View className="px-6 pb-6">
          <View className="items-center gap-10">
            <Stepper currentStep={currentStepIndex} steps={STEPS.length} />
            <Button
              variant="primary"
              onPress={handleNext}
              disabled={!isStepValid || isPending}
              title={isLastStep ? "Criar conta" : "Continuar"}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

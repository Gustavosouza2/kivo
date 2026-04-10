import { View, Platform, Pressable, KeyboardAvoidingView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { setItemAsync } from "expo-secure-store";
import { ArrowLeft } from "lucide-react-native";
import { useConvex } from "convex/react";
import { useRouter } from "expo-router";
import { useTransition } from "react";
import {
  type UserCredential,
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "@/services/firebaseService";
import { Stepper } from "@/components/ui/stepper/Stepper";
import { Button } from "@/components/ui/button/Button";

import { AccountStep } from "./steps/AccountStep";
import { BodyMetricsStep } from "./steps/BodyMetricsStep";
import { GoalsStep } from "./steps/GoalsStep";
import { api } from "../../../convex/_generated/api";
import { useOnboardingStore } from "@/store/onboarding.store";

const STEPS = ["account", "bodyMetrics", "goals"] as const;

export function SignUpScreen() {
  const router = useRouter();

  const {
    data,
    nextStep,
    updateData,
    currentStep,
    isStepValid,
    previousStep,
    setStepValidity,
  } = useOnboardingStore();

  const [isPending, startTransition] = useTransition();

  const currentStepIndex = STEPS.indexOf(currentStep);
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === STEPS.length - 1;

  const convex = useConvex();

  const handleBack = () => {
    if (isFirstStep) router.back();
    else previousStep();
  };

  const handleNext = () => {
    if (!isLastStep) {
      nextStep();
      return;
    }

    startTransition(async () => {
      try {
        const cred: UserCredential = await createUserWithEmailAndPassword(
          auth,
          data.email,
          data.password,
        );

        const idToken = await cred.user.getIdToken();

        await setItemAsync("firebaseIdToken", idToken);
        convex.setAuth(async () => idToken);

        await convex.mutation(api.users.createUser, {
          email: data.email,
          name: data.name,
        });

        await convex.mutation(api.userProfiles.create, {
          age: data.age ?? 0,
          heightCm: data.heightCm ?? 0,
          weightKg: data.weightKg ?? 0,
          daysPerWeek: data.daysPerWeek ?? 0,
          goalDistanceKm: data.goalDistanceKm ?? 0,
        });

        router.replace("/");
      } catch (error) {
        console.log(error);
      }
    });
  };

  const renderStep: Record<string, React.JSX.Element> = {
    account: (
      <AccountStep
        data={{ name: data.name, email: data.email, password: data.password }}
        onChange={(partial) => updateData(partial)}
        onValidityChange={setStepValidity}
      />
    ),
    bodyMetrics: (
      <BodyMetricsStep
        data={{
          heightCm: data.heightCm,
          weightKg: data.weightKg,
          age: data.age,
        }}
        onChange={(partial) => updateData(partial)}
        onValidityChange={setStepValidity}
      />
    ),
    goals: (
      <GoalsStep
        data={{
          goalDistanceKm: data.goalDistanceKm,
          daysPerWeek: data.daysPerWeek,
        }}
        onChange={(partial) => updateData(partial)}
        onValidityChange={setStepValidity}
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
        <View className="flex-1 px-6 py-4">
          <View className="flex-row items-center mb-6">
            <Pressable
              onPress={handleBack}
              className="w-10 h-10 items-center justify-center"
            >
              <ArrowLeft size={24} color="#FFF" />
            </Pressable>
            <View className="flex-1 items-center mr-10">
              <Stepper currentStep={currentStepIndex} steps={STEPS.length} />
            </View>
          </View>

          <View className="flex-1 justify-center">
            {renderStep[currentStep]}
          </View>
        </View>

        <View className="px-6 pb-6">
          <Button
            variant="primary"
            onPress={handleNext}
            disabled={!isStepValid || isPending}
            title={isLastStep ? "Criar conta" : "Continuar"}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

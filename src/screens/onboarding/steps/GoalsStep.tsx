import { zodResolver } from "@hookform/resolvers/zod";
import { useConvex } from "convex/react";
import { useRouter } from "expo-router";
import { setItemAsync } from "expo-secure-store";
import {
  createUserWithEmailAndPassword,
  type UserCredential,
} from "firebase/auth";
import { CalendarDays, Target } from "lucide-react-native";
import { useEffect, useTransition } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button/Button";
import { Input } from "@/components/ui/input/Input";
import { useToast } from "@/components/ui/toast/useToast";
import { mapFirebaseAuthError } from "@/services/errors/mapFirebaseAuthError";
import { auth } from "@/services/firebase";
import type { GoalsStepFormData, OnboardingFormData } from "@/types/onboarding";

import { api } from "../../../../convex/_generated/api";
import { OnboardingHeader } from "../components/OnboardingHeader";
import { goalsSchema } from "../schemas/onboarding.schema";

type GoalsStepProps = {
  updateData: (data: Partial<OnboardingFormData>) => void;
  data: OnboardingFormData;
  reset: () => void;
};

const safeParse = (value: string, field: string) => {
  const parsed = Number(value);
  if (!value || Number.isNaN(parsed)) {
    throw new Error(`Invalid ${field}`);
  }
  return parsed;
};

export function GoalsStep({ updateData, data, reset }: GoalsStepProps) {
  const insets = useSafeAreaInsets();

  const [isPending, startTransition] = useTransition();

  const { showToast } = useToast();
  const router = useRouter();

  const {
    control,
    formState: { errors, isValid },
  } = useForm<GoalsStepFormData>({
    resolver: zodResolver(goalsSchema),
    reValidateMode: "onChange",
    defaultValues: {
      goalDistanceKm: data.goalDistanceKm,
      daysPerWeek: data.daysPerWeek,
    },
    criteriaMode: "all",
    mode: "onChange",
  });
  const values = useWatch({ control });

  useEffect(() => {
    const subscription = setTimeout(() => {
      updateData({
        goalDistanceKm: values.goalDistanceKm ?? "",
        daysPerWeek: values.daysPerWeek ?? "",
      });
    }, 300);

    return () => clearTimeout(subscription);
  }, [values, updateData]);

  const convex = useConvex();

  const onSubmit = () => {
    if (isPending) return;

    startTransition(async () => {
      try {
        const credential: UserCredential = await createUserWithEmailAndPassword(
          auth,
          data.email,
          data.password,
        );

        const idToken = await credential.user.getIdToken();
        await setItemAsync("firebaseIdToken", idToken);
        convex.setAuth(async () => idToken);

        const uid = credential.user.uid;

        await convex
          .mutation(api.users.createUser, {
            email: data.email,
            name: data.name,
            firebaseUid: uid,
          })
          .then((res) => console.log(res))
          .catch((err) => console.log(err));

        await convex.mutation(api.userProfiles.create, {
          firebaseUid: uid,
          age: safeParse(data.age, "age"),
          heightCm: safeParse(data.heightCm, "heightCm"),
          weightKg: safeParse(data.weightKg, "weightKg"),
          daysPerWeek: safeParse(data.daysPerWeek, "daysPerWeek"),
          goalDistanceKm: safeParse(data.goalDistanceKm, "goalDistanceKm"),
        });

        showToast({
          type: "success",
          placement: "top",
          testID: "onboarding-success-toast",
          message: "Conta criada com sucesso",
          description: "Agora voce pode comecar seus treinos.",
        });

        router.replace("/");
        reset();
      } catch (error) {
        const handledError = mapFirebaseAuthError(error);

        showToast({
          type: "error",
          placement: "top",
          testID: "onboarding-error-toast",
          message: "Falha ao criar conta",
          description: handledError.message,
        });
      }
    });
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      keyboardVerticalOffset={insets.top + 20}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
      >
        <View className="flex-1">
          <OnboardingHeader
            title="Seus objetivos"
            subtitle="Defina suas metas para acompanharmos seu progresso"
          />

          <View className="gap-4 mt-4">
            <Controller
              control={control}
              name="goalDistanceKm"
              render={({ field }) => (
                <Input
                  onlyNumbers
                  maxLength={3}
                  placeholder="Ex: 5km"
                  keyboardType="number-pad"
                  onChangeText={field.onChange}
                  label="Meta de distância (km)"
                  value={(field.value as string) ?? ""}
                  error={errors.goalDistanceKm?.message}
                  testID="onboarding-goals-distance-input"
                  icon={<Target size={20} color="#908F90" />}
                />
              )}
            />

            <Controller
              control={control}
              name="daysPerWeek"
              render={({ field }) => (
                <Input
                  onlyNumbers
                  maxLength={1}
                  placeholder="Ex: 3"
                  keyboardType="number-pad"
                  onChangeText={field.onChange}
                  label="Dias de treino por semana"
                  error={errors.daysPerWeek?.message}
                  testID="onboarding-goals-days-input"
                  value={(field.value as string) ?? ""}
                  icon={<CalendarDays size={20} color="#908F90" />}
                />
              )}
            />
          </View>

          <View className="pt-24 mt-auto">
            <Button
              variant="primary"
              title="Criar conta"
              disabled={!isValid}
              isLoading={isPending}
              onPress={() => onSubmit()}
              testID="onboarding-create-account-button"
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

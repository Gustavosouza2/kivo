import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Ruler, Scale } from "lucide-react-native";
import { Controller, useForm, useWatch } from "react-hook-form";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button/Button";
import { Input } from "@/components/ui/input/Input";
import { OnboardingHeader } from "../components/OnboardingHeader";
import { bodyMetricsSchema } from "../schemas/onboarding.schema";

type BodyMetricsFormData = {
  age: string;
  heightCm: string;
  weightKg: string;
};

type BodyMetricsStepProps = {
  updateData: (data: BodyMetricsFormData) => void;
  data: BodyMetricsFormData;
  onNext: () => void;
};

export function BodyMetricsStep({
  onNext,
  data,
  updateData,
}: BodyMetricsStepProps) {
  const insets = useSafeAreaInsets();

  const {
    control,
    formState: { errors, isValid },
  } = useForm<BodyMetricsFormData>({
    resolver: zodResolver(bodyMetricsSchema),
    reValidateMode: "onChange",
    defaultValues: {
      age: data.age,
      heightCm: data.heightCm,
      weightKg: data.weightKg,
    },
    criteriaMode: "all",
    mode: "onChange",
  });

  const values = useWatch({ control });

  const handleNextStep = () => {
    // Update zustand state with form values to persist across steps
    updateData({
      age: values.age ?? "",
      heightCm: values.heightCm ?? "",
      weightKg: values.weightKg ?? "",
    });

    onNext();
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
            title="Sobre você"
            subtitle="Precisamos conhecer melhor seu corpo para personalizar sua experiência"
          />

          <View className="gap-4 mt-4">
            <Controller
              control={control}
              name="age"
              render={({ field }) => (
                <Input
                  onlyNumbers
                  label="Idade"
                  maxLength={2}
                  placeholder="Ex: 25"
                  keyboardType="number-pad"
                  error={errors.age?.message}
                  onChangeText={field.onChange}
                  value={(field.value as string) ?? ""}
                  icon={<Calendar size={20} color="#908F90" />}
                />
              )}
            />

            <Controller
              control={control}
              name="heightCm"
              render={({ field }) => (
                <Input
                  onlyNumbers
                  maxLength={3}
                  label="Altura (cm)"
                  placeholder="Ex: 175"
                  keyboardType="number-pad"
                  onChangeText={field.onChange}
                  error={errors.heightCm?.message}
                  value={(field.value as string) ?? ""}
                  icon={<Ruler size={20} color="#908F90" />}
                />
              )}
            />

            <Controller
              control={control}
              name="weightKg"
              render={({ field }) => (
                <Input
                  onlyNumbers
                  maxLength={3}
                  label="Peso (kg)"
                  placeholder="Ex: 70"
                  keyboardType="number-pad"
                  onChangeText={field.onChange}
                  error={errors.weightKg?.message}
                  value={(field.value as string) ?? ""}
                  icon={<Scale size={20} color="#908F90" />}
                />
              )}
            />
          </View>

          <View style={{ marginTop: "auto", paddingTop: 24 }}>
            <Button
              variant="primary"
              title="Continuar"
              disabled={!isValid}
              onPress={handleNextStep}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

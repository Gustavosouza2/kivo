import { SafeAreaView } from "react-native-safe-area-context";
import { Lock, Mail } from "lucide-react-native";
import { Text, View } from "react-native";
import { useRouter } from "expo-router";

import { AnimatedLogo } from "@/components/AnimatedLogo";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

export function LoginScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background px-6">
      <View className="flex-1 justify-center">
        <View className="items-center mb-10">
          <AnimatedLogo size={100} />
        </View>

        <View className="mb-8">
          <Text className="text-3xl font-bold text-textPrimary text-center mb-3">
            Bem-vindo de volta
          </Text>
          <Text className="text-base text-textTertinary text-center">
            Entre na sua conta para continuar
          </Text>
        </View>

        <View className="gap-5">
          <Input
            label="Email"
            type="email"
            placeholder="seu@email.com"
            icon={<Mail size={20} color="#908F90" />}
          />

          <Input
            label="Senha"
            type="password"
            placeholder="sua senha..."
            icon={<Lock size={20} color="#908F90" />}
          />
        </View>

        <View className="mt-4 items-end">
          <Text className="text-primary text-sm font-semibold">
            Esqueceu a senha?
          </Text>
        </View>
      </View>

      <View className="gap-4 pb-8">
        <Button title="Entrar" variant="primary" onPress={() => {}} />
        <Button
          title="Continuar com Google"
          variant="google"
          onPress={() => {}}
        />

        <View className="flex-row justify-center gap-2 pt-2">
          <Text className="text-textTertinary text-sm">Não tem uma conta?</Text>
          <Text
            className="text-primary text-sm font-semibold"
            onPress={() => router.push("/create-account")}
          >
            Criar conta
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

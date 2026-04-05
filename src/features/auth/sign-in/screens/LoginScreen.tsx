import { SafeAreaView } from "react-native-safe-area-context";
import { Lock, Mail } from "lucide-react-native";
import { Text, View, Alert } from "react-native";
import { useState, useTransition } from "react";
import { useRouter } from "expo-router";

import { passwordSchema } from "@/features/auth/sign-up/schemas/register.schema";
import { AnimatedLogo } from "@/components/AnimatedLogo";
import { useAuthActions } from "@convex-dev/auth/react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";

export function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuthActions();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }

    const validation = passwordSchema.safeParse({ password });
    if (!validation.success) {
      Alert.alert(
        "Erro",
        validation.error.issues[0]?.message ?? "Senha inválida",
      );
      return;
    }

    startTransition(async () => {
      try {
        const authResult = await signIn("password", {
          email,
          password,
        });
        if (authResult.signingIn) {
          router.push("/login"); //TODO: CHANGE TO /HOME WHEN HOME ROUTE IS CREATED
        }
      } catch {
        Alert.alert("Erro", "Email ou senha incorretos");
      }
    });
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signIn("google");
      if (result.redirect) {
        router.push("/login"); //TODO: CHANGE TO /HOME WHEN HOME ROUTE IS CREATED
      }
    } catch {
      Alert.alert("Erro", "Falha ao fazer login com Google");
    }
  };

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
            value={email}
            onChangeText={setEmail}
            placeholder="seu@email.com"
            icon={<Mail size={20} color="#908F90" />}
          />

          <Input
            label="Senha"
            type="password"
            value={password}
            placeholder="sua senha..."
            onChangeText={setPassword}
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
        <Button
          title="Entrar"
          variant="primary"
          disabled={isPending}
          onPress={handleSignIn}
        />
        <Button
          variant="google"
          disabled={isPending}
          onPress={handleGoogleSignIn}
          title="Continuar com Google"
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

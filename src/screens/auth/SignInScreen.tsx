import {
  Text,
  View,
  Platform,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Lock, Mail } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

import { useToast } from "@/components/ui/toast/useToast";
import { Button } from "@/components/ui/button/Button";
import { Input } from "@/components/ui/input/Input";
import { auth } from "@/services/firebase";
import { AnimatedLogo } from "@/components/common/AnimatedLogo";

export function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const { showToast } = useToast();

  const handleLogin = async () => {
    if (loading) return;

    if (!email || !password) {
      showToast({
        type: "error",
        message: "Missing Fields",
        description: "Please enter both email and password",
        placement: "top",
      });
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/");
    } catch (error: any) {
      showToast({
        type: "error",
        message: "Login Failed",
        description: error.message || "Invalid email or password",
        placement: "top",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
          className="flex-1"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 px-6 pt-12 justify-center">
            <View className="items-center mb-10">
              <View className="items-center mb-10">
                <AnimatedLogo size={100} />
              </View>
            </View>

            <View className="mb-8">
              <Text className="text-white text-3xl font-bold mb-2 text-center">
                Bem-vindo de volta
              </Text>
              <Text className="text-gray-400 text-base text-center">
                Entre na sua conta para continuar
              </Text>
            </View>

            <View className="gap-4 mb-6">
              <Input
                label="Email"
                type="email"
                value={email}
                onChangeText={setEmail}
                placeholder="seu@email.com"
                icon={<Mail size={20} color="#908F90" />}
                returnKeyType="next"
              />

              <Input
                label="Senha"
                type="password"
                value={password}
                placeholder="sua senha..."
                onChangeText={setPassword}
                icon={<Lock size={20} color="#908F90" />}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />
            </View>
          </View>

          <View className="px-6 pb-8 pt-4">
            <Button
              disabled={loading || !email || !password}
              onPress={handleLogin}
              isLoading={loading}
              variant="primary"
              title="Entrar"
            />

            <View className="flex-row justify-center gap-2 mt-6 pb-2">
              <Text className="text-gray-400 text-sm">Não tem uma conta?</Text>
              <Text
                className="text-primary text-sm font-semibold"
                onPress={() => router.push("/onboarding")}
              >
                Criar conta
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

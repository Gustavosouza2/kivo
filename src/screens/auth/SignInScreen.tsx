import { AnimatedLogo } from "@/components/common/AnimatedLogo";
import { Button } from "@/components/ui/button/Button";
import { Input } from "@/components/ui/input/Input";
import { useToast } from "@/components/ui/toast/useToast";
import { auth } from "@/services/firebase";
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Lock, Mail } from "lucide-react-native";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const { showToast } = useToast();

  const handleCreateAccount = () => {
    router.push("/onboarding");
  };

  const handleLogin = async () => {
    if (loading) return;

    if (!email || !password) {
      showToast({
        type: "error",
        placement: "top",
        message: "Missing Fields",
        description: "Please enter both email and password",
      });
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/home");
    } catch (error) {
      let message = "Invalid email or password";

      if (error instanceof Error) {
        message = error.message;
      }

      showToast({
        type: "error",
        placement: "top",
        description: message,
        message: "Login Failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          className="flex-1"
          testID="login-scroll-view"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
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
                type="email"
                label="Email"
                value={email}
                returnKeyType="next"
                onChangeText={setEmail}
                placeholder="seu@email.com"
                icon={<Mail size={20} color="#908F90" />}
              />

              <Input
                label="Senha"
                type="password"
                value={password}
                returnKeyType="done"
                placeholder="sua senha..."
                onChangeText={setPassword}
                onSubmitEditing={handleLogin}
                icon={<Lock size={20} color="#908F90" />}
              />
            </View>
          </View>

          <View className="px-6 pb-8 pt-4">
            <Button
              title="Entrar"
              variant="primary"
              isLoading={loading}
              onPress={handleLogin}
              disabled={loading || !email || !password}
            />

            <View className="flex-row justify-center gap-2 mt-6 pb-2">
              <Text className="text-gray-400 text-sm bg-none">
                Não tem uma conta?
              </Text>
              <Pressable
                hitSlop={12}
                accessibilityRole="button"
                onPress={handleCreateAccount}
                testID="login-create-account-link"
              >
                <Text
                  onPress={handleCreateAccount}
                  testID="login-create-account-text"
                  className="text-primary text-sm font-semibold bg-none"
                >
                  Criar conta
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

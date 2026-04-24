import type { TokenResponse } from "expo-auth-session";
import { useRouter } from "expo-router";
import {
  GoogleAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { Lock, Mail } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AnimatedLogo } from "@/components/common/AnimatedLogo";
import { Button } from "@/components/ui/button/Button";
import { Input } from "@/components/ui/input/Input";
import { useSignInWithGoogle } from "@/hooks/useAuth";
import { auth } from "@/services/firebaseService";

export function SignInScreen() {
  const router = useRouter();

  const { response, promptAsync } = useSignInWithGoogle();

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = async () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        router.push("/");
        return user;
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (response?.type === "success") {
      const { idToken } = response.authentication as TokenResponse;
      const credential = GoogleAuthProvider.credential(idToken);
      signInWithCredential(auth, credential);
    }
  }, [response]);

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
          <Text className="text-md text-textTertinary text-center">
            Entre na sua conta para continuar
          </Text>
        </View>

        <View className="gap-4">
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
          {/*<Text className="text-primary text-sm font-semibold">
            Esqueceu a senha?
          </Text>*/}
        </View>
      </View>

      <View className="gap-4 pb-8">
        <Button
          title="Entrar"
          variant="primary"
          disabled={false}
          onPress={handleLogin}
        />
        <Button
          variant="google"
          disabled={false}
          title="Continuar com Google"
          onPress={() => promptAsync()}
        />
        <View className="flex-row justify-center gap-2 pt-2">
          <Text className="text-textTertinary text-sm">Não tem uma conta?</Text>
          <Text
            className="text-primary text-sm font-semibold"
            onPress={() => router.push("/onboarding")}
          >
            Criar conta
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

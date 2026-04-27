import { Platform, KeyboardAvoidingView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Lock, Mail } from "lucide-react-native";
import { useState, useTransition } from "react";
import { useRouter } from "expo-router";
import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import { AnimatedLogo } from "@/components/common/AnimatedLogo";
import { useToast } from '@/components/ui/toast/useToast';
import { Button } from "@/components/ui/button/Button";
import { Input } from "@/components/ui/input/Input";
import { auth } from "@/services/firebase";

export function SignInScreen() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isPending, startTransition] = useTransition();
  
  const { showToast } = useToast()

  const handleLogin = async () => {
    startTransition(async () => {
      signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        router.push("/");
        return user;
      })
      .catch((error) => {
        showToast({
          type: 'error',
          message: 'Erro ao fazer login',
          description: 'Verifique se o email e a senha estão corretos',
          placement: 'bottom',
        });
        console.log(error);
      });
    })

  };

  return (
    <SafeAreaView className="flex-1 bg-background px-6">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
      <View className="flex-1 justify-center mb-20">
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
      </View>

      <View className='flex mt-auto gap-5'>
        <Button
          disabled={!email || !password || isPending}
          onPress={handleLogin}
          isLoading={isPending}
          variant="primary"
          title='Entrar'
        />
        <View className="flex-row justify-center gap-2 pb-5">
          <Text className="text-textTertinary text-sm">Não tem uma conta?</Text>
          <Text
            className="text-primary text-sm font-semibold"
            onPress={() => router.push("/onboarding")}
          >
            Criar conta
          </Text>
        </View>
      </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

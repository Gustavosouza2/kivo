import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background px-6">
      <Text className="text-textPrimary text-2xl font-bold">Rota não encontrada</Text>
      <Text className="mt-2 text-center text-textSecondary text-sm">
        A tela solicitada não existe no roteador do app.
      </Text>
      <Pressable
        accessibilityRole="button"
        className="mt-6 h-12 items-center justify-center rounded-xl bg-primary px-6"
        onPress={() => router.replace('/home')}
      >
        <Text className="font-bold text-textButton">Voltar para Home</Text>
      </Pressable>
    </View>
  );
}

import { Bell } from "lucide-react-native";
import { Image, Pressable, Text, View } from "react-native";

import { StreakCard } from "@/components/ui/streak-card";
import theme from "@/theme";
import type { StreakCardModel } from "../hooks/useStreakCard";
import {
  homeAvatar,
  homeGreeting,
  homeHeader,
  homeNotificationButton,
  homeSectionHeader,
  homeSectionTitle,
  homeUserName,
  homeUserSummary,
  homeUserText,
} from "../styles";

type HomeHeaderProps = {
  streakCard: StreakCardModel;
  greeting: string;
  userName: string;
};

export const HomeHeader = ({
  streakCard,
  greeting,
  userName,
}: HomeHeaderProps) => {
  return (
    <View className="gap-6">
      <View className={homeHeader()}>
        <View className={homeUserSummary()}>
          <Image
            resizeMode="cover"
            className={homeAvatar()}
            accessibilityLabel={`Foto de perfil de ${userName}`}
            source={require("../../../../assets/images/profile-image.png")}
          />

          <View className={homeUserText()}>
            <Text className={homeGreeting()}>{greeting}</Text>
            <Text
              className={homeUserName()}
              ellipsizeMode="tail"
              numberOfLines={1}
            >
              {userName}
            </Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Notificações"
          className={homeNotificationButton()}
        >
          <Bell size={24} color={theme.textPrimary} strokeWidth={1.8} />
        </Pressable>
      </View>

      <StreakCard
        days={streakCard.days}
        title={streakCard.title}
        testID="home-streak-card"
        maxValue={streakCard.maxValue}
        description={streakCard.description}
        currentValue={streakCard.currentValue}
      />

      <View className="mt-5 -mb-5">
        <View className={homeSectionHeader()}>
          <Text className={homeSectionTitle()}>Atividades recentes</Text>
        </View>
      </View>
    </View>
  );
};

import { useQuery } from "convex/react";
import { Bell } from "lucide-react-native";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  type ActivityBadge,
  ActivityCard,
  type ActivityStat,
} from "@/components/ui/activity-card";
import { StreakCard } from "@/components/ui/streak-card";
import { useFirebaseUser } from "@/hooks/useFirebaseUser";
import theme from "@/theme";

import { api } from "../../../convex/_generated/api";
import {
  homeAvatar,
  homeGreeting,
  homeHeader,
  homeNotificationButton,
  homeScreen,
  homeScrollContent,
  homeSectionHeader,
  homeSectionTitle,
  homeUserName,
  homeUserSummary,
} from "./styles";

const recentActivityBadges: ActivityBadge[] = [
  {
    id: "personal-best",
    label: "Personal Best",
    tone: "warning",
  },
  {
    id: "streak",
    label: "5 Day Streak",
    tone: "success",
  },
];

const recentActivityStats: ActivityStat[] = [
  {
    id: "distance",
    label: "Distance",
    unit: "km",
    value: "7.5",
  },
  {
    id: "pace",
    label: "Pace",
    unit: "/km",
    value: "5:38",
  },
  {
    id: "time",
    label: "Time",
    value: "42:15",
  },
];

export function HomeScreen() {
  const user = useFirebaseUser();
  const profile = useQuery(
    api.userProfiles.getByFirebaseUid,
    user?.uid ? { firebaseUid: user.uid } : "skip",
  );

  const daysPerWeek = profile?.daysPerWeek ?? 5;
  const weeklyRunCount = Math.min(4, daysPerWeek);

  const userName = user?.displayName || "User";

  return (
    <SafeAreaView className={homeScreen()}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerClassName={homeScrollContent()}
      >
        <View className={homeHeader()}>
          <View className={homeUserSummary()}>
            <Image
              resizeMode="cover"
              className={homeAvatar()}
              accessibilityLabel={`${userName}'s profile picture`}
              source={require("../../../assets/images/kivo-logo.png")}
            />

            <View>
              <Text className={homeGreeting()}>Good morning</Text>
              <Text className={homeUserName()}>{userName}</Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            className={homeNotificationButton()}
          >
            <Bell size={24} color={theme.textPrimary} strokeWidth={1.8} />
          </Pressable>
        </View>

        <StreakCard
          currentValue={weeklyRunCount}
          testID="home-streak-card"
          maxValue={daysPerWeek}
        />

        <View className="mt-11 gap-5">
          <View className={homeSectionHeader()}>
            <Text className={homeSectionTitle()}>Atividades Recentes</Text>
          </View>

          <ActivityCard
            badges={recentActivityBadges}
            stats={recentActivityStats}
            testID="home-activity-card"
            title="Central Park, NYC"
            type="Morning run"
            dateLabel="Today"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

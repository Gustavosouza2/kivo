import { useQuery } from 'convex/react';
import { Bell } from 'lucide-react-native';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { type ActivityBadge, ActivityCard, type ActivityStat } from '@/components/ui/activity-card';
import { StreakCard } from '@/components/ui/streak-card';
import { useFirebaseUser } from '@/hooks/useFirebaseUser';
import theme from '@/theme';

import { api } from '../../../convex/_generated/api';
import { getHomeGreeting } from './getHomeGreeting';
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
} from './styles';

const recentActivityBadges: ActivityBadge[] = [
  {
    id: 'personal-best',
    label: 'Melhor marca',
    tone: 'warning',
  },
  {
    id: 'streak',
    label: '5 dias seguidos',
    tone: 'success',
  },
];

const recentActivityStats: ActivityStat[] = [
  {
    id: 'distance',
    label: 'Distância',
    unit: 'km',
    value: '7.5',
  },
  {
    id: 'pace',
    label: 'Ritmo',
    unit: '/km',
    value: '5:38',
  },
  {
    id: 'time',
    label: 'Tempo',
    value: '42:15',
  },
];

export function HomeScreen() {
  const user = useFirebaseUser();
  const profile = useQuery(
    api.userProfiles.getByFirebaseUid,
    user?.uid ? { firebaseUid: user.uid } : 'skip',
  );

  const daysPerWeek = profile?.daysPerWeek ?? 5;
  const weeklyRunCount = Math.min(4, daysPerWeek);

  const userName = user?.displayName || 'Usuário';
  const greeting = getHomeGreeting();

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
              accessibilityLabel={`Foto de perfil de ${userName}`}
              source={require('../../../assets/images/profile-image.png')}
            />

            <View>
              <Text className={homeGreeting()}>{greeting}</Text>
              <Text className={homeUserName()}>{userName}</Text>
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
          currentValue={weeklyRunCount}
          testID="home-streak-card"
          maxValue={daysPerWeek}
        />

        <View className="mt-11 gap-5">
          <View className={homeSectionHeader()}>
            <Text className={homeSectionTitle()}>Atividades recentes</Text>
          </View>

          <ActivityCard
            badges={recentActivityBadges}
            stats={recentActivityStats}
            testID="home-activity-card"
            title="Central Park, NYC"
            type="Corrida matinal"
            dateLabel="Hoje"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

import { CalendarDays, Circle, Zap } from 'lucide-react-native';
import type { ComponentType } from 'react';
import { Text, View, type ViewProps } from 'react-native';

import theme from '@/theme';
import { Card, CardContent } from '../card';
import { EmptyComponent } from '../empty';
import {
  activityBadge,
  activityBadges,
  activityBadgeText,
  activityCard,
  activityContent,
  activityDateBadge,
  activityDateText,
  activityInfo,
  activityMapGlow,
  activityMetaRow,
  activityStat,
  activityStatDivider,
  activityStatLabel,
  activityStats,
  activityStatUnit,
  activityStatValue,
  activityTitle,
  activityType,
} from './styles';

type IconProps = {
  size?: number;
  color?: string;
  fill?: string;
  strokeWidth?: number;
};

export type ActivityBadge = {
  tone?: 'success' | 'warning';
  icon?: ComponentType<IconProps>;
  label: string;
  id: string;
};

export type ActivityStat = {
  unit?: string;
  value: string;
  label: string;
  id: string;
};

type ActivityCardBaseProps = ViewProps & {
  badges?: ActivityBadge[];
  testID?: string;
};

type FilledActivityCardProps = ActivityCardBaseProps & {
  dateLabel: string;
  isEmpty?: false;
  stats: ActivityStat[];
  title: string;
  type: string;
};

type EmptyActivityCardProps = ActivityCardBaseProps & {
  dateLabel?: string;
  isEmpty: true;
  stats?: ActivityStat[];
  title?: string;
  type?: string;
};

export type ActivityCardProps = FilledActivityCardProps | EmptyActivityCardProps;

const defaultBadgeIconByTone: Record<Required<ActivityBadge>['tone'], ComponentType<IconProps>> = {
  success: Zap,
  warning: Circle,
};

function ActivityBadgeItem({ badge }: { badge: ActivityBadge }) {
  const tone = badge.tone ?? 'success';
  const Icon = badge.icon ?? defaultBadgeIconByTone[tone];
  const iconColor = tone === 'warning' ? '#FFA80A' : theme.primary;

  return (
    <View className={activityBadge({ tone })}>
      <Icon size={tone === 'warning' ? 10 : 13} color={iconColor} fill={iconColor} />
      <Text className={activityBadgeText({ tone })}>{badge.label}</Text>
    </View>
  );
}

function ActivityStatItem({ isLast, stat }: { isLast: boolean; stat: ActivityStat }) {
  return (
    <>
      <View className={activityStat()}>
        <Text className={activityStatLabel()}>{stat.label}</Text>
        <Text className={activityStatValue()}>
          {stat.value}
          {!!stat.unit && <Text className={activityStatUnit()}> {stat.unit}</Text>}
        </Text>
      </View>

      {!isLast && <View className={activityStatDivider()} />}
    </>
  );
}

export function ActivityCard({
  className = '',
  badges = [],
  dateLabel,
  isEmpty,
  testID,
  stats = [],
  title = '',
  type = '',
  ...props
}: ActivityCardProps) {
  if (isEmpty) {
    return (
      <EmptyComponent
        className={className}
        testID={testID ? `${testID}-empty` : undefined}
        {...props}
      />
    );
  }

  return (
    <Card className={activityCard({ className })} testID={testID} {...props}>
      <CardContent spacing="none" className={activityContent()}>
        <View pointerEvents="none" className={activityMapGlow()} />

        <View className={activityMetaRow()}>
          <View className={activityInfo()}>
            <Text className={activityType()}>{type}</Text>
            <Text numberOfLines={2} className={activityTitle()}>
              {title}
            </Text>
          </View>

          <View className={activityDateBadge()}>
            <CalendarDays size={13} color={theme.textTertinary} />
            <Text className={activityDateText()}>{dateLabel}</Text>
          </View>
        </View>

        <View className={activityStats()}>
          {stats.map((stat, index) => (
            <ActivityStatItem key={stat.id} stat={stat} isLast={index === stats.length - 1} />
          ))}
        </View>

        {badges.length > 0 && (
          <View className={activityBadges()}>
            {badges.map((badge) => (
              <ActivityBadgeItem key={badge.id} badge={badge} />
            ))}
          </View>
        )}
      </CardContent>
    </Card>
  );
}

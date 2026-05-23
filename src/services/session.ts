import AsyncStorage from '@react-native-async-storage/async-storage';

const FEATURE_INTRO_SEEN_KEY = '@kivo/feature-intro-seen';

export async function hasSeenFeatureIntro() {
  return (await AsyncStorage.getItem(FEATURE_INTRO_SEEN_KEY)) === 'true';
}

export async function markFeatureIntroSeen() {
  await AsyncStorage.setItem(FEATURE_INTRO_SEEN_KEY, 'true');
}

import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * Storage implementation required by ConvexAuthProvider for React Native.
 * Convex expects an object with async `getItem`, `setItem` and `removeItem` methods.
 * Using AsyncStorage ensures the JWT persists across app restarts.
 */
const convexStorage = {
  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.warn("AsyncStorage getItem failed:", error);
      return null;
    }
  },

  async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.warn("AsyncStorage setItem failed:", error);
    }
  },

  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.warn("AsyncStorage removeItem failed:", error);
    }
  },
};

export default convexStorage;

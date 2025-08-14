import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";

export async function registerForPushNotificationsAsync() {
  // Android notification channel setup
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250, 250, 250],
      showBadge: false,
    });
  }

  // Request permissions (works in Expo Go for local notifications)
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  // Skip push token retrieval if running in Expo Go (storeClient)
  if (Constants.executionEnvironment === "storeClient") {
    return finalStatus; // local notifications only
  }

  // If granted and not in Expo Go, get push token
  if (finalStatus === "granted") {
    const token = (await Notifications.getExpoPushTokenAsync()).data;
    console.log("Push token:", token);
  }

  return finalStatus;
}

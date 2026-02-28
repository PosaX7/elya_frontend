// App.tsx
import * as React from "react";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import NewsScreen from "./src/screens/NewsScreen";
import GuideNavigator from "./src/navigation/GuideNavigator";

const Tab = createBottomTabNavigator();

export default function App() {
  const theme = {
    ...DefaultTheme,
    colors: { ...DefaultTheme.colors, background: "#f7f7f7" },
  };

  return (
    <NavigationContainer theme={theme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: "#1e90ff",
          tabBarStyle: {
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          },
          tabBarIcon: ({ color, size }) => {
            const map: Record<string, keyof typeof Ionicons.glyphMap> = {
              News: "newspaper-outline",
              Guide: "book-outline",
              Quizz: "help-circle-outline",
              Stats: "stats-chart-outline",
            };
            return <Ionicons name={map[route.name]} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="News" component={NewsScreen} />
        <Tab.Screen name="Guide" component={GuideNavigator} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

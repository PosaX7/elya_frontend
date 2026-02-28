import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import GuideHomeScreen from "../screens/GuideHomeScreen";
import GuideMatiereScreen from "../screens/GuideMatieresScreen";
import GuideChapitreScreen from "../screens/GuideChapitreScreen";
import GuideDetailScreen from "../screens/GuideDetailScreen";

export type GuideStackParamList = {
  GuideHome: undefined;
  GuideMatieres: { category: string };
  GuideChapitres: { subjectId: string; category: string };
  GuideDetail: { chapterId: number; category: string };
};

const GuideStack = createNativeStackNavigator<GuideStackParamList>();

export default function GuideNavigator() {
  return (
    <GuideStack.Navigator>
      <GuideStack.Screen
        name="GuideHome"
        component={GuideHomeScreen}
        options={{ title: "Guide" }}
      />
      <GuideStack.Screen
        name="GuideMatieres"
        component={GuideMatiereScreen}
        options={{ title: "Matières" }}
      />
      <GuideStack.Screen
        name="GuideChapitres"
        component={GuideChapitreScreen}
        options={{ title: "Chapitres" }}
      />
      <GuideStack.Screen
        name="GuideDetail"
        component={GuideDetailScreen}
        options={{ title: "Contenu" }}
      />
    </GuideStack.Navigator>
  );
}

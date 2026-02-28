import React from "react";
import { View, StyleSheet, TouchableOpacity, Text, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

type GuideStackParamList = {
  GuideHome: undefined;
  GuideMatieres: { type: "cours" | "exercices" };
  GuideChapitres: { matiereId: number; type: "cours" | "exercices" };
  GuideDetail: { id: number; type: "cours" | "exercices" | "epreuves" | "sujets" };
};

type Props = {
  navigation: NativeStackNavigationProp<GuideStackParamList, "GuideHome">;
  route: RouteProp<GuideStackParamList, "GuideHome">;
};

export default function GuideHomeScreen({ navigation }: Props) {
  return (
    <LinearGradient colors={["#2193b0", "#6dd5ed"]} style={styles.container}>
      <View style={styles.content}>
        <CustomButton
          icon="book-outline"
          label="Cours"
          onPress={() => navigation.navigate("GuideMatieres", { type: "cours" })}
        />
        <CustomButton
          icon="pencil-outline"
          label="Exercices"
          onPress={() => navigation.navigate("GuideMatieres", { type: "exercices" })}
        />
        <CustomButton
          icon="document-text-outline"
          label="Épreuves"
          onPress={() => navigation.navigate("GuideDetail", { id: 0, type: "epreuves" })}
        />
        <CustomButton
          icon="school-outline"
          label="Sujets Examens"
          onPress={() => navigation.navigate("GuideDetail", { id: 0, type: "sujets" })}
        />
      </View>
    </LinearGradient>
  );
}

function CustomButton({
  label,
  icon,
  onPress,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}) {
  const { width } = useWindowDimensions(); // Récupère la taille écran en temps réel
  return (
    <TouchableOpacity
      style={[styles.button, { width: width * 0.9 }]} // Responsive avec 90% largeur écran
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.buttonContent}>
        <Ionicons name={icon} size={22} color="#fff" style={styles.icon} />
        <Text style={styles.buttonText}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    marginTop: 60,
    alignItems: "center",
    gap: 16,
  },
  button: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingVertical: 16,
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20, // marge intérieure gauche/droite
  },
  icon: {
    marginRight: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
  },
});

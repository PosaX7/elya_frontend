import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { getApiUrl } from "../services/api";

type GuideStackParamList = {
  GuideHome: undefined;
  GuideMatieres: { type: "cours" | "exercices" };
  GuideChapitres: { matiereId: number; type: "cours" | "exercices" };
  GuideDetail: {
    id: number;
    type: "cours" | "exercices" | "epreuves" | "sujets";
  };
};

type Matiere = {
  id: number;
  nom: string;
};

type Props = {
  navigation: NativeStackNavigationProp<GuideStackParamList, "GuideMatieres">;
  route: RouteProp<GuideStackParamList, "GuideMatieres">;
};

export default function GuideMatieresScreen({ navigation, route }: Props) {
  const { type } = route.params;
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMatieres() {
      try {
        const res = await fetch(getApiUrl("matieres/"));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setMatieres(data.results || data);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchMatieres();
  }, []);

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: "Liste Matières" });
  }, [navigation]);

  return (
    <View style={styles.container}>
      {loading && <Text>Chargement...</Text>}
      {error && <Text style={styles.error}>Erreur : {error}</Text>}

      <FlatList
        data={matieres}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CustomButton
            icon="book-outline"
            label={item.nom}
            onPress={() =>
              navigation.navigate("GuideChapitres", {
                matiereId: item.id,
                type,
              })
            }
          />
        )}
        ListEmptyComponent={
          !loading && !error ? <Text>Aucune matière trouvée</Text> : null
        }
      />
    </View>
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
  const { width } = useWindowDimensions();
  return (
    <TouchableOpacity
      style={[styles.button, { width: width * 0.9 }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.buttonContent}>
        <Ionicons name={icon} size={22} color="#0369a1" style={styles.icon} />
        <Text style={styles.buttonText}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  button: {
    backgroundColor: "rgba(3,105,161,0.1)",
    paddingVertical: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  icon: {
    marginRight: 12,
  },
  buttonText: {
    color: "#111",
    fontSize: 16,
    fontWeight: "600",
    flexShrink: 1,
  },
  error: { color: "red" },
});

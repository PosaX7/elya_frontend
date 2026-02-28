import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { getApiUrl } from "../services/api";

type GuideStackParamList = {
  GuideHome: undefined;
  GuideMatieres: { type: "cours" | "exercices" };
  GuideChapitres: { matiereId: number; type: "cours" | "exercices" };
  GuideDetail: { id: number; type: "cours" | "exercices" | "epreuves" | "sujets" };
};

type Chapitre = {
  id: number;
  titre: string;
};

type Props = {
  navigation: NativeStackNavigationProp<GuideStackParamList, "GuideChapitres">;
  route: RouteProp<GuideStackParamList, "GuideChapitres">;
};

export default function GuideChapitreScreen({ navigation, route }: Props) {
  const { matiereId, type } = route.params;
  const [chapitres, setChapitres] = useState<Chapitre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchChapitres() {
      try {
        const res = await fetch(getApiUrl(`chapitres/?matiere=${matiereId}`));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setChapitres(data.results || data);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchChapitres();
  }, [matiereId]);

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: "Liste Chapitres" });
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Erreur : {error}</Text>
      </View>
    );
  }

  if (chapitres.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Aucun chapitre trouvé pour cette matière.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={chapitres}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("GuideDetail", { id: item.id, type })}
        >
          <Text style={styles.title}>{item.titre}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  card: {
    backgroundColor: "rgba(3,105,161,0.1)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0369a1",
  },
  error: { color: "red", textAlign: "center" },
});

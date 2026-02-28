import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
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

type Contenu = {
  id: number;
  type?: string;
  titre?: string;
  texte?: string;
  chapitre?: number;
};

type ChapitreDetail = {
  id: number;
  titre: string;
  contenus: Contenu[];
};

type Props = {
  navigation: NativeStackNavigationProp<GuideStackParamList, "GuideDetail">;
  route: RouteProp<GuideStackParamList, "GuideDetail">;
};

export default function GuideDetailScreen({ navigation, route }: Props) {
  const { id, type } = route.params;
  const [chapitre, setChapitre] = useState<ChapitreDetail | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchContenu() {
      try {
        const res = await fetch(getApiUrl(`chapitres/${id}/`)); // adapte ton endpoint si nécessaire
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setChapitre(data);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchContenu();
  }, [id, type]);

  React.useLayoutEffect(() => {
    navigation.setOptions({ title: "Détail Chapitre" });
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

  if (!chapitre) {
    return (
      <View style={styles.center}>
        <Text>Aucun contenu trouvé</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{chapitre.titre}</Text>

      {chapitre.contenus && chapitre.contenus.length > 0 ? (
        chapitre.contenus.map((c) => (
          <View key={c.id} style={{ marginBottom: 16 }}>
            {c.titre && <Text style={styles.subTitle}>{c.titre}</Text>}
            {c.texte && <Text style={styles.paragraph}>{c.texte}</Text>}
          </View>
        ))
      ) : (
        <Text>Aucun contenu disponible.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0369a1",
    marginBottom: 16,
  },
  subTitle: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 6,
    color: "#0f172a",
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    color: "#111",
  },
  error: { color: "red" },
});

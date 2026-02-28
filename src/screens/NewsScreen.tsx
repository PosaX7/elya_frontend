import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { getApiUrl } from "../services/apiNews";

export default function NewsScreen() {
  const [articles, setArticles] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadArticles() {
      try {
        const res = await fetch(getApiUrl("news"));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setArticles(data.results || data);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Dernières Actualités</Text>

      {loading && <Text>Chargement...</Text>}
      {error && <Text style={styles.error}>Erreur : {error}</Text>}

      <FlatList
        data={articles}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.content}</Text>
          </View>
        )}
        ListEmptyComponent={!loading && !error ? <Text>Aucun article</Text> : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f9f9f9" },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
  card: { padding: 12, marginBottom: 12, backgroundColor: "#fff", borderRadius: 8 },
  title: { fontWeight: "bold", marginBottom: 4 },
  error: { color: "red" },
});

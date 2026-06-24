import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Button,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

export default function HomeScreen({ navigation }) {
  // Estado para armazenar os dados da API
  const [dados, setDados] = useState([]);

  // Estado para controlar carregamento
  const [loading, setLoading] = useState(true);

  // Executa quando a tela é carregada
  useEffect(() => {
    carregarDados();
  }, []);

  // Função para buscar dados da API do Recife
  async function carregarDados() {
    try {
      const response = await fetch(
        "https://dados.recife.pe.gov.br/api/3/action/package_search?q=saude"
      );

      const json = await response.json();

      setDados(json.result.results);
    } catch (error) {
      console.log("Erro ao carregar dados:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Recife Saúde</Text>

      {/* Botão para tela de localização */}
      <View style={styles.botao}>
        <Button
          title="MINHA LOCALIZAÇÃO"
          onPress={() =>
            navigation.navigate("Localizacao", {
              unidadeSaude: "Não selecionada",
            })
          }
        />
      </View>

      {/* Botão para tela de histórico */}
      <View style={styles.botao}>
        <Button
          title="HISTÓRICO"
          onPress={() => navigation.navigate("Historico")}
        />
      </View>

      <Text style={styles.subtitulo}>
        Dados da API do Portal Dados Recife
      </Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={dados}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("Localizacao", {
                  unidadeSaude: item.title,
                })
              }
            >
              <Text style={styles.nome}>
                {item.title}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },

  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop: 10,
  },

  botao: {
    marginBottom: 10,
  },

  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
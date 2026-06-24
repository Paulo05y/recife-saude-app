import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  Text,
  StyleSheet
} from "react-native";

import api from "../services/api";

export default function HistoryScreen() {

  const [dados, setDados] = useState([]);

  useEffect(() => {
    carregarHistorico();
  }, []);

  async function carregarHistorico() {
    try {

      const response = await api.get("/localizacao");

      setDados(response.data);

    } catch (error) {

      console.log("Erro ao carregar histórico:", error);

    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        Histórico de Localizações
      </Text>

      <FlatList
        data={dados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.label}>
              Unidade de Saúde:
            </Text>

            <Text style={styles.valor}>
              {item.unidadeSaude}
            </Text>

            <Text style={styles.label}>
              Latitude:
            </Text>

            <Text style={styles.valor}>
              {item.latitude}
            </Text>

            <Text style={styles.label}>
              Longitude:
            </Text>

            <Text style={styles.valor}>
              {item.longitude}
            </Text>

            <Text style={styles.label}>
              Data:
            </Text>

            <Text style={styles.valor}>
              {new Date(item.data).toLocaleString()}
            </Text>

          </View>

        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff"
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15
  },

  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    marginBottom: 10,
    borderRadius: 10
  },

  label: {
    fontWeight: "bold",
    marginTop: 5
  },

  valor: {
    marginBottom: 5
  }

});
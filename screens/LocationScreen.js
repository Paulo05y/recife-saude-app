import React, { useState } from "react";
import {
  View,
  Button,
  Text,
  StyleSheet,
  Alert
} from "react-native";

import * as Location from "expo-location";
import api from "../services/api";

export default function LocationScreen({ route }) {

  // Recebe a unidade selecionada na Home
  const unidadeSaude =
    route?.params?.unidadeSaude ||
    "Não informada";

  // Estado para armazenar a localização
  const [localizacao, setLocalizacao] =
    useState(null);

  // Função para capturar a localização
  async function capturarLocalizacao() {

    try {

      // Solicita permissão para acessar o GPS
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {

        Alert.alert(
          "Permissão negada",
          "É necessário permitir o acesso à localização."
        );

        return;
      }

      // Obtém a posição atual do usuário
      const posicao =
        await Location.getCurrentPositionAsync({});

      setLocalizacao(posicao);

      // Envia os dados para o backend
      await api.post("/localizacao", {

        latitude:
          posicao.coords.latitude,

        longitude:
          posicao.coords.longitude,

        unidadeSaude:
          unidadeSaude

      });

      Alert.alert(
        "Sucesso",
        "Localização salva com sucesso!"
      );

    } catch (error) {

      console.log(unidadeSaude);

      Alert.alert(
        "Erro",
        "Não foi possível salvar a localização."
      );

    }
  }

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Localização do Usuário
      </Text>

      <Text style={styles.unidade}>
        Unidade Selecionada:
      </Text>

      <Text style={styles.nomeUnidade}>
        {unidadeSaude}
      </Text>

      <Button
        title="Capturar Localização"
        onPress={capturarLocalizacao}
      />

      {localizacao && (

        <View style={styles.card}>

          <Text style={styles.label}>
            Latitude:
          </Text>

          <Text>
            {localizacao.coords.latitude}
          </Text>

          <Text style={styles.label}>
            Longitude:
          </Text>

          <Text>
            {localizacao.coords.longitude}
          </Text>

        </View>

      )}

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff"
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },

  unidade: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5
  },

  nomeUnidade: {
    fontSize: 16,
    marginBottom: 20
  },

  card: {
    marginTop: 20,
    padding: 15,
    backgroundColor: "#f2f2f2",
    borderRadius: 10
  },

  label: {
    fontWeight: "bold",
    marginTop: 10
  }

});
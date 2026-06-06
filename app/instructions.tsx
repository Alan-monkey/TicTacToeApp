import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import CustomButton from "../components/CustomButton";

export default function InstructionsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Instrucciones</Text>
      <Text style={styles.text}>1. El juego es para 2 jugadores.</Text>
      <Text style={styles.text}>2. X siempre empieza primero.</Text>
      <Text style={styles.text}>3. El primero en alinear 3 gana.</Text>
      <Text style={styles.text}>4. Si se llenan todos los cuadros sin ganador, es empate.</Text>
      <CustomButton title="Volver" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5DFBB",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#11686A",
    marginBottom: 30,
  },
  text: {
    fontSize: 18,
    color: "#562C2C",
    marginBottom: 10,
    textAlign: "center",
  },
});

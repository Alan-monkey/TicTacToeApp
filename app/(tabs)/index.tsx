import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import CustomButton from "../../components/CustomButton";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logoCircle}>
        <Text style={styles.logoText}>X O</Text>
      </View>

      <Text style={styles.title}>Tic-Tac-Toe</Text>
      <Text style={styles.subtitle}>Juego del Gato</Text>

      <CustomButton title="Jugar local" onPress={() => router.push("/game")} />

      <CustomButton
        title="Crear sala"
        onPress={() => router.push("/create-room")}
      />

      <CustomButton
        title="Unirse a sala"
        onPress={() => router.push("/join-room")}
      />

      <CustomButton
        title="Instrucciones"
        onPress={() => router.push("/instructions")}
      />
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
  logoCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#F2542D",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
    borderWidth: 6,
    borderColor: "#11686A",
  },
  logoText: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "bold",
  },
  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#11686A",
  },
  subtitle: {
    fontSize: 22,
    color: "#0E9594",
    marginBottom: 30,
  },
});
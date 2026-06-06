import { router } from "expo-router";
import { doc, setDoc } from "firebase/firestore";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import CustomButton from "../components/CustomButton";
import { db } from "../firebaseConfig";

export default function CreateRoomScreen() {
  const [roomCode, setRoomCode] = useState("");

  const createRoom = async () => {
    const code = Math.floor(1000 + Math.random() * 9000).toString();

    await setDoc(doc(db, "games", code), {
      board: Array(9).fill(null),
      turn: "X",
      winner: null,
      players: 1,
      createdAt: new Date(),
      emote:null,
    });

    setRoomCode(code);

    Alert.alert("Sala creada", `Código de sala: ${code}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crear sala</Text>

      {roomCode ? (
        <>
          <Text style={styles.label}>Código de sala:</Text>
          <Text style={styles.code}>{roomCode}</Text>

          <CustomButton
            title="Entrar como jugador X"
            onPress={() =>
              router.push({
                pathname: "/online-game",
                params: { roomCode, player: "X" },
              })
            }
          />
        </>
      ) : (
        <CustomButton title="Crear nueva sala" onPress={createRoom} />
      )}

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
  label: {
    fontSize: 22,
    color: "#562C2C",
  },
  code: {
    fontSize: 55,
    fontWeight: "bold",
    color: "#F2542D",
    marginBottom: 25,
  },
});
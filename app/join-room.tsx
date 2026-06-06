import { router } from "expo-router";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import CustomButton from "../components/CustomButton";
import { db } from "../firebaseConfig";

export default function JoinRoomScreen() {
  const [roomCode, setRoomCode] = useState("");

  const joinRoom = async () => {
    if (roomCode.length < 4) {
      Alert.alert("Error", "Escribe un código válido");
      return;
    }

    const roomRef = doc(db, "games", roomCode);
    const roomSnap = await getDoc(roomRef);

    if (!roomSnap.exists()) {
      Alert.alert("Error", "La sala no existe");
      return;
    }

    await updateDoc(roomRef, {
      players: 2,
    });

    router.push({
      pathname: "/online-game",
      params: { roomCode, player: "O" },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Unirse a sala</Text>

      <TextInput
        style={styles.input}
        placeholder="Código de sala"
        keyboardType="number-pad"
        maxLength={4}
        value={roomCode}
        onChangeText={setRoomCode}
      />

      <CustomButton title="Entrar como jugador O" onPress={joinRoom} />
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
  input: {
    width: "85%",
    backgroundColor: "#fff",
    borderWidth: 3,
    borderColor: "#0E9594",
    borderRadius: 20,
    padding: 15,
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
    color: "#562C2C",
  },
});
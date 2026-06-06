import { ResizeMode, Video } from "expo-av";
import { router, useLocalSearchParams } from "expo-router";
import { doc, onSnapshot, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Board from "../components/Board";
import CustomButton from "../components/CustomButton";
import { checkWinner } from "../constants/checkWinner";
import { db } from "../firebaseConfig";

export default function OnlineGameScreen() {
  const { roomCode, player } = useLocalSearchParams();

  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState<string | null>(null);
  const [showEmotes, setShowEmotes] = useState(false);
  const [incomingEmote, setIncomingEmote] = useState<string | null>(null);
  const [winnerLine, setWinnerLine] = useState<number[]>([]);

  useEffect(() => {
    const roomRef = doc(db, "games", String(roomCode));

    const unsubscribe = onSnapshot(roomRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();

        setBoard(data.board);
        setTurn(data.turn);
        setWinner(data.winner?.winner ?? null);
        setWinnerLine(data.winner?.line ?? []);


        if (data.emote && data.emote.player !== player) {
          setIncomingEmote(data.emote.value);
          setTimeout(() => setIncomingEmote(null), 3000);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSquarePress = async (index: number) => {
    if (board[index] || winner) return;

    if (turn !== player) {
      Alert.alert("Espera", "No es tu turno");
      return;
    }

    const newBoard = [...board];
    newBoard[index] = String(player);

    const result = checkWinner(newBoard);

    const roomRef = doc(db, "games", String(roomCode));

    await updateDoc(roomRef, {
      board: newBoard,
      turn: turn === "X" ? "O" : "X",
      winner: result ?? null,
    });

  };

  const resetGame = async () => {
    const roomRef = doc(db, "games", String(roomCode));

    await updateDoc(roomRef, {
      board: Array(9).fill(null),
      turn: "X",
      winner: null,
      winnerLine: []
    });
  };

  const sendEmote = async (value: string) => {
    setShowEmotes(false);
    const roomRef = doc(db, "games", String(roomCode));
    await updateDoc(roomRef, {
      emote: { player: String(player), value, timestamp: Date.now() },
    });
  };

return (
  <View style={styles.container}>
    <Text style={styles.title}>Sala: {roomCode}</Text>
    <Text style={styles.player}>Tú eres: {player}</Text>

    <Text style={styles.status}>
      {winner
        ? winner === "Empate"
          ? "Resultado: Empate"
          : `Ganador: ${winner}`
        : `Turno: ${turn}`}
    </Text>

    <Board board={board} onSquarePress={handleSquarePress} winnerLine={winnerLine} />

    <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
      <Text style={styles.resetText}>Reiniciar juego</Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.thoughtBubble}
      onPress={() => setShowEmotes(!showEmotes)}
    >
      <Text style={styles.thoughtDots}>• • •</Text>
    </TouchableOpacity>

    {showEmotes && (
      <View style={styles.emotePanel}>
        {["😂", "💀"].map((emote) => (
          <TouchableOpacity key={emote} onPress={() => sendEmote(emote)}>
            <Text style={styles.emoteOption}>{emote}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity onPress={() => sendEmote("video")}>
          <Text style={styles.emoteOption}>😼</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => sendEmote("box")}>
          <Text style={styles.emoteOption}>🥊</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => sendEmote("uiiauu")}>
          <Text style={styles.emoteOption}>🐈</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => sendEmote("SS1")}>
          <Text style={styles.emoteOption}>⚡</Text>
        </TouchableOpacity>
      </View>
    )}

    {incomingEmote && (
      <View style={styles.incomingEmote}>
        {incomingEmote === "video" ? (
          <Video
            source={require("../assets/gifs/gif_gato.mp4")}
            style={{ width: 200, height: 200 }}
            shouldPlay
            isLooping={false}
            resizeMode={ResizeMode.CONTAIN}
          />
        ) : incomingEmote === "box" ? (
          <Video
            source={require("../assets/gifs/gatobox.mp4")}
            style={{ width: 200, height: 200 }}
            shouldPlay
            isLooping={false}
            resizeMode={ResizeMode.CONTAIN}
          />

        ) : incomingEmote === "uiiauu" ? (
          <Video
            source={require("../assets/gifs/uiiauu.mp4")}
            style={{ width: 200, height: 200 }}
            shouldPlay
            isLooping={false}
            resizeMode={ResizeMode.CONTAIN}
          />
        ) : incomingEmote === "SS1" ? (
          <Video
            source={require("../assets/gifs/SSF1.mp4")}
            style={{ width: 200, height: 200 }}
            shouldPlay
            isLooping={false}
            resizeMode={ResizeMode.CONTAIN}
          />
        ) : (
          <Text style={styles.incomingEmoteText}>{incomingEmote}</Text>
        )}
      </View>
    )}

    <CustomButton title="Salir" onPress={() => router.back()} />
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
    fontSize: 30,
    fontWeight: "bold",
    color: "#11686A",
  },
  player: {
    fontSize: 20,
    color: "#0E9594",
    marginBottom: 15,
  },
  status: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#562C2C",
    marginBottom: 25,
  },
  resetButton: {
    backgroundColor: "#F2542D",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 30,
    marginTop: 30,
    marginBottom: 5,
  },
  resetText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  thoughtBubble: {
    backgroundColor: "#F2542D",
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 15,
  },
  thoughtDots: {
    color: "#fff",
    fontSize: 20,
    letterSpacing: 4,
  },
  emotePanel: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 10,
    marginTop: 10,
    gap: 10,
  },
  emoteOption: {
    fontSize: 36,
  },
  incomingEmote: {
    position: "absolute",
    top: 80,
    alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 20,
    padding: 20,
  },
  incomingEmoteText: {
    fontSize: 80,
  },
});

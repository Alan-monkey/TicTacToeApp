import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Board from "../components/Board";
import CustomButton from "../components/CustomButton";
import { checkWinner } from "../constants/checkWinner";

export default function GameScreen() {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState<string | null>(null);
  const [winnerLine, setWinnerLine] = useState<number[]>([]);
  
  const handleSquarePress = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = turn;

    const result = checkWinner(newBoard);
    setBoard(newBoard);

    if (result) {
      setWinner(result.winner);
      setWinnerLine(result.line);
      if (result.winner === "Empate") {
        Alert.alert("Resultado", "¡El juego terminó en empate!");
      } else {
        Alert.alert("Ganador", `¡Ganó el jugador ${result.winner}!`);
      }
    } else {
      setTurn(turn === "X" ? "O" : "X");
    }

  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurn("X");
    setWinner(null);
    setWinnerLine([]);

  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tic-Tac-Toe</Text>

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

      <CustomButton title="Volver al inicio" onPress={() => router.back()} />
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
});
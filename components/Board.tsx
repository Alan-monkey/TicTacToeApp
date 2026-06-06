import React from "react";
import { StyleSheet, View } from "react-native";
import Square from "./Square";
import WinnerLine from "./WinnerLine";

type Props = {
  board: (string | null)[];
  onSquarePress: (index: number) => void;
  winnerLine?: number[];
};

export default function Board({ board, onSquarePress, winnerLine }: Props) {
  return (
    <View style={styles.board}>
      {board.map((value, index) => (
        <Square
          key={index}
          value={value}
          onPress={() => onSquarePress(index)}
        />
      ))}
      {winnerLine && winnerLine.length > 0 && (
        <WinnerLine line={winnerLine} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    width: 300,
    height: 300,
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#11686A",
    borderRadius: 18,
    padding: 8,
  },
});

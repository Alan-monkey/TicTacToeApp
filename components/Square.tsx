import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Props = {
  value: string | null;
  onPress: () => void;
};

export default function Square({ value, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.square} onPress={onPress}>
      <Text style={[styles.text, value === "X" ? styles.x : styles.o]}>
        {value}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  square: {
    width: "33.33%",
    height: "33.33%",
    backgroundColor: "#ffffff",
    borderWidth: 4,
    borderColor: "#11686A",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  text: {
    fontSize: 55,
    fontWeight: "bold",
  },
  x: {
    color: "#F2542D",
  },
  o: {
    color: "#F5DFBB",
  },
});
import React, { useEffect } from "react";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from "react-native-reanimated";

const BOARD_SIZE = 300;
const CELL = BOARD_SIZE / 3;
const PAD = 8;

type Props = {
  line: number[];
};

function getLineStyle(line: number[]) {
  if (line.length === 0) return null;

  const [a, , c] = line;

  const rowA = Math.floor(a / 3);
  const colA = a % 3;
  const rowC = Math.floor(c / 3);
  const colC = c % 3;

  const x1 = PAD + colA * CELL + CELL / 2;
  const y1 = PAD + rowA * CELL + CELL / 2;
  const x2 = PAD + colC * CELL + CELL / 2;
  const y2 = PAD + rowC * CELL + CELL / 2;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.sqrt(dx * dx + dy * dy);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

  return { x1, y1, length, angle };
}

export default function WinnerLine({ line }: Props) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = 0;
    progress.value = withTiming(1, { duration: 500 });
  }, [line]);

  const style = getLineStyle(line);
  if (!style) return null;

  const { x1, y1, length, angle } = style;

  const animatedStyle = useAnimatedStyle(() => ({
    width: progress.value * length,
  }));

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          height: 8,
          backgroundColor: "#44ffdaff",
          borderRadius: 4,
          top: y1 - 4,
          left: x1,
          transformOrigin: "left center",
          transform: [{ rotate: `${angle}deg` }],
        },
        animatedStyle,
      ]}
    />
  );
}

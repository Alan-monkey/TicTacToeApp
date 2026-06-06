export type WinResult = {
  winner: string;
  line: number[];
} | null;

export const checkWinner = (board: (string | null)[]): WinResult => {
  const wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let combo of wins) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a]!, line: combo };
    }
  }

  if (!board.includes(null)) {
    return { winner: "Empate", line: [] };
  }

  return null;
};

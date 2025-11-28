export enum Move {
    Paper,
    Rock,
    Scissors,
    Spock,
    Lizard,
}

export enum Outcome {
    PlayerWins,
    PlayerLoses,
    Tie,
}

const beats: Record<Move, Move[]> = {
  [Move.Rock]: [Move.Scissors, Move.Lizard],
  [Move.Scissors]: [Move.Paper, Move.Lizard],
  [Move.Paper]: [Move.Rock, Move.Spock],
  [Move.Spock]: [Move.Rock, Move.Scissors],
  [Move.Lizard]: [Move.Spock, Move.Paper]
};

export const createRockPaperScissors = ()=>{
    return {
        play(playerMove:Move,opponentMove:Move):Outcome {

            if (playerMove === opponentMove){
                return Outcome.Tie
            }

            const winCondition = beats[playerMove]
            if (winCondition.includes(opponentMove)) return Outcome.PlayerWins
            return Outcome.PlayerLoses
        }
    }
}
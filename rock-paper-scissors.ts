export enum Move {
    Paper,
    Rock,
    Scissors,
}

export enum Outcome {
    PlayerWins,
    PlayerLoses,
}

export const createRockPaperScissors = ()=>{
    return {
        play(p1Move:Move,p2Move:Move) {
            if(p2Move === Move.Scissors) return Outcome.PlayerLoses
            return Outcome.PlayerWins
        }
    }
}
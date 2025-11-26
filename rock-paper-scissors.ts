export enum Move {
    Paper,
    Rock,
    Scissors,
}

export enum Outcome {
    PlayerWins,
    PlayerLoses,
    Tie,
}

export const createRockPaperScissors = ()=>{
    return {
        play(p1Move:Move,p2Move:Move) {
            if (p1Move === Move.Scissors){
                if (p2Move === Move.Paper) return Outcome.PlayerWins
                if (p2Move === Move.Rock) return Outcome.PlayerLoses
                if (p2Move === Move.Scissors) return Outcome.Tie

            }
            if (p1Move === Move.Rock){
                if (p2Move === Move.Paper) return Outcome.PlayerLoses
                if (p2Move === Move.Scissors) return Outcome.PlayerWins
                if (p2Move === Move.Rock) return Outcome.Tie

            }
            if (p1Move === Move.Paper){
                if (p2Move === Move.Paper) return Outcome.Tie
                if (p2Move === Move.Scissors) return Outcome.PlayerLoses
                if (p2Move === Move.Rock) return Outcome.PlayerWins

            }
            throw Error('Invalid inputs')
        }
    }
}
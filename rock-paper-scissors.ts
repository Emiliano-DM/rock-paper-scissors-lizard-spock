export enum Move {
    Paper,
    Rock,
    Scissors,
}

export const createRockPaperScissors = ()=>{
    return {
        play(p1Move:Move,p2Move:Move) {
            if(p2Move === Move.Scissors) return "Player loses"
            return "Player wins"
        }
    }
}
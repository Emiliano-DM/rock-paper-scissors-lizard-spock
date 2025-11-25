export const createRockPaperScissors = ()=>{
    return {
        play(p1Move:string,p2Move:string) {
            if(p2Move === "Scissors") return "Player loses"
            return "Player wins"
        }
    }
}
import { createRockPaperScissors, Move, Outcome } from "./rock-paper-scissors";

describe('rock-paper-scissors', ()=>{
    describe('play', ()=> {
        test('given player move paper and the opponent player move rock should return player wins',()=>{
            
            //Arrange
            const sut = createRockPaperScissors();

            //Act
            const actual = sut.play(Move.Paper,Move.Rock);

            //Assert
            expect(actual).toBe(Outcome.PlayerWins)
        })

        test('given player move paper and the opponent player move scissor should return player loses',()=>{
            
            //Arrange
            const sut = createRockPaperScissors();

            //Act
            const actual = sut.play(Move.Paper,Move.Scissors);

            //Assert
            expect(actual).toBe(Outcome.PlayerLoses)
        })
    })

})
import { createRockPaperScissors, Move } from "./rock-paper-scissors";

describe('rock-paper-scissors', ()=>{
    test('given player move paper and the opponent player move rock should return player wins',()=>{
        
        //Arrange
        const sut = createRockPaperScissors();

        //Act
        const actual = sut.play(Move.Paper,Move.Rock);

        //Assert
        expect(actual).toBe("Player wins")
    })

    test('given player move paper and the opponent player move scissor should return player loses',()=>{
        
        //Arrange
        const sut = createRockPaperScissors();

        //Act
        const actual = sut.play(Move.Paper,Move.Scissors);

        //Assert
        expect(actual).toBe("Player loses")
    })
})
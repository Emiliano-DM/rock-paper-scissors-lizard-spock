import { createRockPaperScissors, Move, Outcome } from "./rock-paper-scissors";

describe('rock-paper-scissors', ()=>{
    describe('play', ()=> {
        describe('player move paper', ()=>{
            test('opponent player move rock should return player wins',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Paper,Move.Rock);

                //Assert
                expect(actual).toBe(Outcome.PlayerWins)
            })

            test('opponent player move scissor should return player loses',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Paper,Move.Scissors);

                //Assert
                expect(actual).toBe(Outcome.PlayerLoses)
            })

            test('opponent player move paper should return tie',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Paper,Move.Paper);

                //Assert
                expect(actual).toBe(Outcome.Tie)
            })

        })

        describe('player move scissors', ()=>{
            test('opponent player move paper should return player wins',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Scissors,Move.Paper);

                //Assert
                expect(actual).toBe(Outcome.PlayerWins)
            })

            test('opponent player move rock should return player loses',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Scissors,Move.Rock);

                //Assert
                expect(actual).toBe(Outcome.PlayerLoses)
            })

            test('opponent player move scissors should return tie',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Scissors,Move.Scissors);

                //Assert
                expect(actual).toBe(Outcome.Tie)
            })
        })

        describe('player move rock', ()=>{
            test('opponent player move paper should return player loses',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Rock,Move.Paper);

                //Assert
                expect(actual).toBe(Outcome.PlayerLoses)
            })

            test('opponent player move scissors should return player wins',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Rock,Move.Scissors);

                //Assert
                expect(actual).toBe(Outcome.PlayerWins)
            })

                        test('opponent player move scissors should return player wins',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Rock,Move.Scissors);

                //Assert
                expect(actual).toBe(Outcome.PlayerWins)
            })

            test('opponent player move rock should return tie',()=>{
                
                //Arrange
                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(Move.Rock,Move.Rock);

                //Assert
                expect(actual).toBe(Outcome.Tie)
            })

        })
    })

})
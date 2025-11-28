import { createRockPaperScissors, Move, Outcome } from "./rock-paper-scissors";

describe('rock-paper-scissors', ()=>{
    describe('play', ()=> {
        describe('player wins', ()=>{
            describe('player moves paper',()=>{
                test('opponent player move rock',()=>{
                    
                    //Arrange
                    const playerMove = Move.Paper;
                    const opponentMove = Move.Rock;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();
                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    
                    //Assert
                    expect(actual).toBe(expected)
                })
                test('opponent player move spock',()=>{
                    
                    //Arrange
                    const playerMove = Move.Paper;
                    const opponentMove = Move.Spock;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();
                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    
                    //Assert
                    expect(actual).toBe(expected)
                })
            })

            describe('player moves scissors', ()=>{
                test('opponent player move paper',()=>{
                    
                    //Arrange
                    const playerMove = Move.Scissors;
                    const opponentMove = Move.Paper;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
                test('opponent player move lizard',()=>{
                    
                    //Arrange
                    const playerMove = Move.Scissors;
                    const opponentMove = Move.Lizard;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })

            })

            describe('player moves rock', ()=>{
                test('opponent player move scissors',()=>{
                    
                    //Arrange
                    const playerMove = Move.Rock;
                    const opponentMove = Move.Scissors;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
                test('opponent player move lizard',()=>{
                    
                    //Arrange
                    const playerMove = Move.Rock;
                    const opponentMove = Move.Lizard;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
            })

            describe('player moves spock',()=>{
                test('opponent player move rock',()=>{
                    
                    //Arrange
                    const playerMove = Move.Spock;
                    const opponentMove = Move.Rock;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
                test('opponent player move scissors',()=>{
                    
                    //Arrange
                    const playerMove = Move.Spock;
                    const opponentMove = Move.Scissors;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
            })

            describe('player moves lizard',()=>{
                test('opponent player move paper',()=>{
                    
                    //Arrange
                    const playerMove = Move.Lizard;
                    const opponentMove = Move.Paper;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
                test('opponent player move spock',()=>{
                    
                    //Arrange
                    const playerMove = Move.Lizard;
                    const opponentMove = Move.Spock;
                    const expected = Outcome.PlayerWins;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
            })

        })

        describe('player loses', ()=>{
            describe('player moves paper', ()=>{
                test('opponent player move scissor',()=>{
                    
                    //Arrange
                    const playerMove = Move.Paper;
                    const opponentMove = Move.Scissors;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();
                    
                    //Act
                    const actual = sut.play(playerMove,Move.Scissors);

                    //Assert
                    expect(actual).toBe(expected)
                })
                test('opponent player move lizard',()=>{
                    
                    //Arrange
                    const playerMove = Move.Paper;
                    const opponentMove = Move.Lizard;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();
                    
                    //Act
                    const actual = sut.play(playerMove,Move.Scissors);

                    //Assert
                    expect(actual).toBe(expected)
                })
            })

            describe('player moves scissors', ()=>{
                test('opponent player move rock',()=>{
                    
                    //Arrange
                    const playerMove = Move.Scissors;
                    const opponentMove = Move.Rock;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
                test('opponent player move spock',()=>{
                    
                    //Arrange
                    const playerMove = Move.Scissors;
                    const opponentMove = Move.Spock;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
            })

            describe('player moves rock',()=>{
                test('opponent player move paper',()=>{
                    
                    //Arrange
                    const playerMove = Move.Rock;
                    const opponentMove = Move.Paper;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
                test('opponent player move spock',()=>{
                    
                    //Arrange
                    const playerMove = Move.Rock;
                    const opponentMove = Move.Spock;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
            })

            describe('player moves spock',()=>{
                test('opponent player move lizard',()=>{
                    
                    //Arrange
                    const playerMove = Move.Spock;
                    const opponentMove = Move.Lizard;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
                test('opponent player move paper',()=>{
                    
                    //Arrange
                    const playerMove = Move.Paper;
                    const opponentMove = Move.Lizard;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
            })

            describe('player moves lizard',()=>{
                test('opponent player move scissors',()=>{
                    
                    //Arrange
                    const playerMove = Move.Lizard;
                    const opponentMove = Move.Scissors;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })

                test('opponent player move rock',()=>{
                    
                    //Arrange
                    const playerMove = Move.Lizard;
                    const opponentMove = Move.Rock;
                    const expected = Outcome.PlayerLoses;

                    const sut = createRockPaperScissors();

                    //Act
                    const actual = sut.play(playerMove,opponentMove);

                    //Assert
                    expect(actual).toBe(expected)
                })
            })
        })

        describe('player tie', ()=>{
            test('player moves paper opponent player move paper',()=>{
                
                //Arrange
                const playerMove = Move.Paper;
                const opponentMove = Move.Paper;
                const expected = Outcome.Tie;

                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(playerMove,opponentMove);

                //Assert

                expect(actual).toBe(expected)
            })

            test('player moves scissors opponent player move scissors',()=>{
                
                //Arrange
                const playerMove = Move.Scissors;
                const opponentMove = Move.Scissors;
                const expected = Outcome.Tie;

                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(playerMove,opponentMove);

                //Assert
                expect(actual).toBe(expected)
            })

            test('player moves rock opponent player move rock',()=>{
                
                //Arrange
                const playerMove = Move.Rock;
                const opponentMove = Move.Rock;
                const expected = Outcome.Tie;

                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(playerMove,opponentMove);

                //Assert
                expect(actual).toBe(expected)
            })

            test('player moves spock opponent player move spock',()=>{
                
                //Arrange
                const playerMove = Move.Spock;
                const opponentMove = Move.Spock;
                const expected = Outcome.Tie;

                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(playerMove,opponentMove);

                //Assert
                expect(actual).toBe(expected)
            })

            test('player moves lizard opponent player move lizard',()=>{
                
                //Arrange
                const playerMove = Move.Lizard;
                const opponentMove = Move.Lizard;
                const expected = Outcome.Tie;

                const sut = createRockPaperScissors();

                //Act
                const actual = sut.play(playerMove,opponentMove);

                //Assert
                expect(actual).toBe(expected)
            })
        })

    
    })

})
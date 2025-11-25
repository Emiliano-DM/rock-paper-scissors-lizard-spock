import { createRockPaperScissors } from "./rock-paper-scissors";

describe('rock-paper-scissors', ()=>{
    test('given player move paper and the opponent player move rock should return player wins',()=>{
        const sut = createRockPaperScissors();
        const actual = sut.play("Paper","Rock");
    })
})
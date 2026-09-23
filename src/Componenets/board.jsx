import React, { useState } from "react";
import Square from "./square";

function Board(){

    const [squares, setSquares] = useState(Array(9).fill(null));
    const [xturn, setXturn] = useState(true);

    const WinnerAnnouncement = () => {
        const winnerlogic = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6],
        ];

        for(let logic of winnerlogic){
            const [a,b,c] = logic;

            if(
                squares[a] !== null &&
                squares[a] === squares[b] &&
                squares[a] === squares[c]
            ){
                return squares[a];
            }
        }

        return false;
    }

    const isWinner = WinnerAnnouncement();

    const handleClick = (index) => {
        if(squares[index] || isWinner){
            return;
        }

        const copyState = [...squares];
        copyState[index] = xturn ? "X" : "O";
        setSquares(copyState);
        setXturn(!xturn);
    }

    const handleReset = () => {
        setSquares(Array(9).fill(null));
        setXturn(true);
    }

    return(
        <div className="board">

            {isWinner ? 
                <>
                    {isWinner} won the game
                    <button onClick={handleReset}>Play Again</button>
                </>
                :
                <>
                    <h4>Player {xturn ? "X" :"O"}</h4>
                    <div className="row">
                        <Square onClick={() => handleClick(0)} value={squares[0]} />
                        <Square onClick={() => handleClick(1)} value={squares[1]} />
                        <Square onClick={() => handleClick(2)} value={squares[2]} />
                    </div>

                    <div className="row">
                        <Square onClick={() => handleClick(3)} value={squares[3]} />
                        <Square onClick={() => handleClick(4)} value={squares[4]} />
                        <Square onClick={() => handleClick(5)} value={squares[5]} />
                    </div>

                    <div className="row">
                        <Square onClick={() => handleClick(6)} value={squares[6]} />
                        <Square onClick={() => handleClick(7)} value={squares[7]} />
                        <Square onClick={() => handleClick(8)} value={squares[8]} />
                    </div>
                </>
            }

        </div>
    )
}

export default Board;
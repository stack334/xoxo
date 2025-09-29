let board = ["","","","","","","","",""];
let gameOver = false;

const cells = document.querySelectorAll(".cell");
const restartBtn = document.getElementById("restart");
const resetScoreBtn = document.getElementById("resetScore");
const playerScoreSpan = document.getElementById("playerScore");
const aiScoreSpan = document.getElementById("aiScore");
const drawScoreSpan = document.getElementById("drawScore");

let scores = {
    player: 0,
    ai: 0,
    draw: 0
};

// =========== GAME LOGIC ===========
function checkWinner(player) {
    const winConditions = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    for(let condition of winConditions){
        const [a,b,c] = condition;
        if(board[a]===player && board[b]===player && board[c]===player){
            highlightWin(condition);
            return true;
        }
    }
    return false;
}

function isBoardFull(){ return board.every(cell=>cell!==""); }

function highlightWin(condition){
    condition.forEach(i=>{
        cells[i].style.backgroundColor="#fff";
        cells[i].style.color="#ff0000";
        cells[i].style.transform="scale(1.2)";
    });
}

// =========== MINIMAX AI ===========
function minimax(newBoard, player){
    const huPlayer="X";
    const aiPlayer="O";
    if(checkWinner(huPlayer)) return {score:-10};
    if(checkWinner(aiPlayer)) return {score:10};
    if(isBoardFull()) return {score:0};

    let moves=[];
    for(let i=0;i<newBoard.length;i++){
        if(newBoard[i]===""){
            let move={index:i};
            newBoard[i]=player;
            move.score=(player===aiPlayer)?minimax(newBoard,huPlayer).score:minimax(newBoard,aiPlayer).score;
            newBoard[i]="";
            moves.push(move);
        }
    }

    let bestMove;
    if(player===aiPlayer){
        let bestScore=-Infinity;
        for(let i=0;i<moves.length;i++){
            if(moves[i].score>bestScore){
                bestScore=moves[i].score;
                bestMove=moves[i];
            }
        }
    } else {
        let bestScore=Infinity;
        for(let i=0;i<moves.length;i++){
            if(moves[i].score<bestScore){
                bestScore=moves[i].score;
                bestMove=moves[i];
            }
        }
    }
    return bestMove;
}

// =========== PLAYER MOVE ===========
function playerMove(index){
    if(!gameOver && board[index]===""){
        board[index]="X";
        cells[index].textContent="X";

        if(checkWinner("X")){
            alert("Kamu menang! 🎉");
            gameOver=true;
            scores.player++;
            updateScore();
            return;
        } else if(isBoardFull()){
            alert("Permainan seri! 🤝");
            gameOver=true;
            scores.draw++;
            updateScore();
            return;
        }

        // AI move
        setTimeout(()=>{
            let best=minimax(board,"O");
            board[best.index]="O";
            cells[best.index].textContent="O";

            if(checkWinner("O")){
                alert("Komputer menang! 💻");
                gameOver=true;
                scores.ai++;
                updateScore();
            } else if(isBoardFull()){
                alert("Permainan seri! 🤝");
                gameOver=true;
                scores.draw++;
                updateScore();
            }
        }, 300);
    }
}

// =========== UPDATE SCORE ===========
function updateScore(){
    playerScoreSpan.textContent=scores.player;
    aiScoreSpan.textContent=scores.ai;
    drawScoreSpan.textContent=scores.draw;
}

// =========== EVENT LISTENERS ===========
cells.forEach((cell,index)=>cell.addEventListener("click",()=>playerMove(index)));

restartBtn.addEventListener("click",()=>resetBoard(false));
resetScoreBtn.addEventListener("click",()=>resetBoard(true));

function resetBoard(resetScores){
    board=["","","","","","","","",""];
    gameOver=false;
    cells.forEach(cell=>{
        cell.textContent="";
        cell.style.backgroundColor="#111";
        cell.style.color="#fff";
        cell.style.transform="scale(1)";
    });
    if(resetScores){
        scores={player:0,ai:0,draw:0};
        updateScore();
    }
}

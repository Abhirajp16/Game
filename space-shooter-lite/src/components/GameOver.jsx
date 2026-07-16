function GameOver({restartGame}){
    return(
        <div className="game-over">
            <h2>Game Over</h2>
            <button onClick={restartGame}>Play Again</button>
        </div>
    );
}
export default GameOver;
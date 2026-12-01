const gameBoard = (() => {
    let gameboard = [];

    const generateBoard = () => {
        const container = document.querySelector(".container");
        for( let i = 0; i < 9; i++) {
            let newDiv = document.createElement('div');
            gameboard.push(newDiv);
            newDiv.textContent = "";
            newDiv.style.border = '1px solid black';
            console.log(newDiv);
            container.appendChild(newDiv);
        }
    };


    return {generateBoard};
})();

const createPlayer = ((name) => {
    name = name;
})



function playGame() {
    gameBoard.generateBoard();

}


playGame();
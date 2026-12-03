const gameBoard = (() => {
    
    // determines whether 'x' or 'o'
    let xOrStatus = true;

    //generates 3x3 tic tac toe board
    const generateBoard = () => {
        
        const container = document.querySelector(".container");
        

        while(container.firstChild) {
            container.removeChild(container.firstChild);
        }

        for( let i = 0; i < 9; i++) {
            let newDiv = document.createElement('div');
            newDiv.setAttribute('id', i+1);
            newDiv.textContent = ""
            newDiv.style.border = '5px solid black';
            newDiv.style.borderRadius = '5px';
            newDiv.addEventListener('click', changeTile);
            container.appendChild(newDiv);    
        }
    };


    const changeTile = (event) => {
        if(event.target.textContent == "" && xOrStatus) {
            event.target.textContent = "X"
            xOrStatus = false;
        }
        else if(event.target.textContent == "" && !xOrStatus) {
            event.target.textContent = "O";
            xOrStatus = true;
        }
    };

    

    return {generateBoard, xOrStatus};
})();

const createPlayer = (name, xOrO) => {
    return {name, xOrO};
    
}


const form = document.getElementById('playerForm');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const player1Value = document.getElementById('player1').value;
    const player2Value = document.getElementById('player2').value;
    const player1 = createPlayer(player1Value, 'X');
    const player2 = createPlayer(player2Value, 'O');
    playGame(player1, player2);
})

function playGame(player1, player2) {
    gameBoard.generateBoard();
    const container = document.querySelector(".container");
    const player1Head = document.createElement('h1');
    const player2Head = document.createElement('h1');
    // const player1 = player1;
    // const player2 = player2;
    player1Head.textContent = `Player1: ${player1.name}`;
    player2Head.textContent = `Player2: ${player2.name}`;
    player1Head.setAttribute('id', 'player');
    player2Head.setAttribute('id', 'player');
    container.appendChild(player1Head);
    container.appendChild(player2Head);

    
}

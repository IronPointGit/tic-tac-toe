const gameBoard = (() => {
    
    const container = document.querySelector(".container");
    const player1Head = document.createElement('h1');
    const player2Head = document.createElement('h1');
    // determines whether 'x' or 'o'
    let xOrStatus = true;
    let winner = false;
    
    //generates 3x3 tic tac toe board
    const generateBoard = (player1, player2) => {
        
        //remove form display 
        while(container.firstChild) {
            container.removeChild(container.firstChild);
        }

        //create gameboard 3x3 grid
        for( let i = 0; i < 9; i++) {
            let newDiv = document.createElement('div');
            newDiv.setAttribute('id', i+1);
            newDiv.textContent = ""
            newDiv.style.border = '5px solid black';
            newDiv.style.borderRadius = '5px';
            newDiv.addEventListener('click', changeTile);
            container.appendChild(newDiv);    
        }

        
        player1Head.textContent = `Player1: ${player1.name} your turn`;
        player2Head.textContent = `Player2: ${player2.name} your turn`;
        player1Head.setAttribute('id', 'player1');
        player2Head.setAttribute('id', 'player2');
        player2Head.setAttribute('hidden', true);
        console.log(player2Head);
        
        container.appendChild(player1Head);
        container.appendChild(player2Head);

        playGame();
    };

    //create a player obj
    const createPlayer = (name, xOrO) => {
        return {name, xOrO};
    }


    //change a gameboards tile state when clicked
    const changeTile = (event) => {
        if(event.target.textContent == "" && xOrStatus) {
            event.target.textContent = "X"
            xOrStatus = false;
            display();
            
        }
        else if(event.target.textContent == "" && !xOrStatus) {
            event.target.textContent = "O";
            xOrStatus = true;
            display();
        }
    };

    function display() {
        if(xOrStatus === true) {
            player1Head.toggleAttribute('hidden', false);
            player2Head.setAttribute('hidden', true);
            
            }
        else {
            player2Head.toggleAttribute('hidden', false);
            player1Head.setAttribute('hidden', true);
            
            }
        }
    

    
    function playGame() {
        

   
    console.log(xOrStatus);

        
    // while(winner) {
        
    // }
    

    
}
    
//get player name data from form
const form = document.getElementById('playerForm');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const player1Value = document.getElementById('player1').value;
    const player2Value = document.getElementById('player2').value;
    const player1 = createPlayer(player1Value, 'X');
    const player2 = createPlayer(player2Value, 'O');
    generateBoard(player1, player2);
})



// return {generateBoard, playGame, xOrStatus};
    
    
})();





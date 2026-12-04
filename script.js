let player1 = "";
let player2 = "";

//get player name data from form
const form = document.getElementById('playerForm');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        const player1Value = document.getElementById('player1').value;
        const player2Value = document.getElementById('player2').value;
        player1 = createPlayer(player1Value, 'X');
        player2 = createPlayer(player2Value, 'O');
        gameBoard.generateBoard(player1, player2);
    })

  //create a player obj
    const createPlayer = (name, xOrO) => {
        return {name, xOrO};
    };

const gameBoard = (() => {
    
    const container = document.querySelector(".container");
    const player1Head = document.createElement('h1');
    const player2Head = document.createElement('h1');
    const tiles =[]
    const winConditions =[[0,1,2], [3,4,5], [6,7,8],
                          [0,3,6], [1,4,7], [2,5,8],
                          [0,4,8], [2,4,6]];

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
            newDiv.setAttribute('class', 'tile');
            newDiv.setAttribute('id', i);
            newDiv.textContent = ""
            newDiv.style.border = '5px solid black';
            newDiv.style.borderRadius = '5px';
            newDiv.addEventListener('click', changeTile);
            container.appendChild(newDiv);
            tiles.push(newDiv);  
            
        }

        //create player name content and hide player 2
        player1Head.textContent = `Player1: ${player1.name} your turn`;
        player2Head.textContent = `Player2: ${player2.name} your turn`;
        player1Head.setAttribute('id', 'player1');
        player2Head.setAttribute('id', 'player2');
        player2Head.setAttribute('hidden', true);
        
        container.appendChild(player1Head);
        container.appendChild(player2Head);

    };

  


    //Determine players turn and update display
    function playerTurn() {
        if(xOrStatus === true) {
            player1Head.toggleAttribute('hidden', false);
            player2Head.setAttribute('hidden', true);
            
            }
        else {
            player2Head.toggleAttribute('hidden', false);
            player1Head.setAttribute('hidden', true);
            
            }
        };
    
     //change a gameboards tile state when clicked
    const changeTile = (event) => {
        
        if(event.target.textContent == "" && xOrStatus) {
            let position = event.target.id
            event.target.textContent = player1.xOrO;
            tiles.splice(position, 1, event.target.textContent);
            xOrStatus = false;
            checkWinner();
            playerTurn();
            
        }
        else if(event.target.textContent == "" && !xOrStatus) {
            let position = event.target.id
            event.target.textContent = player2.xOrO;
            tiles.splice(position, 1, event.target.textContent);
            xOrStatus = true;
            checkWinner();
            playerTurn();
        }
    };

    
    function checkWinner() {
        for(const array of winConditions) {
            const winningTiles = []
            for(const item of array) {
                if(tiles[item] !== "") {
                    winningTiles.push(tiles[item]);                   
                    
                }   
            }
            if(winningTiles.every(item => item === winningTiles[0])) {
                console.log('winner');
                while(container.firstChild) {
                    container.removeChild(container.firstChild);                    
                }
                 let newDiv = document.createElement('div');
                 newDiv.setAttribute('class', 'winner')
                 let newBtn = document.createElement('button')
                 newBtn.addEventListener('click', () => {
                    window.location.reload();
                 });
                 newBtn.textContent = "Play Again";
                    if(winningTiles[0] === "X") {
                        newDiv.textContent = `Congratulations! ${player1.name} You win!`
                        container.appendChild(newDiv);
                        newDiv.appendChild(newBtn);
                    }
                    else {
                        newDiv.textContent = `Congratulations! ${player2.name} You win!`
                        container.appendChild(newDiv)
                        newDiv.appendChild(newBtn);
                    }
                    
                };
        }
        
        };
         
        return{generateBoard};
    
})();





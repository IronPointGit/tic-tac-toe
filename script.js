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

const createPlayer = ((name, xOrStatus) => {
    name = name;
    
})


let playGameBtn = document.querySelector('#playGameBtn');

playGameBtn.addEventListener('click', playGame);

function playGame() {
    gameBoard.generateBoard();
    
}

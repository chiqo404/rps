function getcomputerchoice(){
    let k = Math.random();
    let a = 1/3;
    let b = 2/3;
    if(k < a) return "Rock";
    else if(k < b) return "Paper";
    else return "Scissors";
}
let humanscore = 0;
let computerscore = 0;
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();
    let result = 0;
    if(humanChoice == "rock"){
        if(computerChoice == "paper") result = -1;
        else if(computerChoice == "scissors") result = 1;
    }
    else if(humanChoice == "paper"){
        if(computerChoice == "scissors") result = -1;
        else if(computerChoice == "rock") result = 1;
    }
    else{
        if(computerChoice == "rock") result = -1;
        else if(computerChoice == "paper") result = 1;
    }
    // if(result == 0) return ("Tie!");
    // else if(result == -1){
    //           computerscore++;
    //     return ("You Lose! " + computerChoice + " beats " + humanChoice);
    // }
    // else{
    //            humanscore++;
    //     return ("You Win! " + humanChoice + " beats " + computerChoice);
    // }
    return result;
}

const buttons = document.querySelectorAll("button");
// buttons.forEach(button => {
//   button.style.backgroundColor = "blue";
// });
const scores = document.querySelector("#scores");
buttons.forEach(button => {
    button.addEventListener("click", () => {
        humanChoice = button.textContent;
        let computerChoice = getcomputerchoice();
        let result = playRound(humanChoice, computerChoice);
        if(result == 1) humanscore++;
        else if(result == -1) computerscore++;
        if(humanscore == 5) {
            alert("You Won!");
            humanscore = 0; computerscore = 0;
        }
        if(computerscore == 5){
            alert("Computer Won!");
            humanscore = 0; computerscore = 0;
        } 
        const human = document.querySelector("#human");
        const computer = document.querySelector("#computer");
        human.textContent = "Your score is: " + humanscore;
        computer.textContent = "Computer's score is: " + computerscore;
        // scores.appendChild(human);
        // scores.appendChild(Computer);
    });
});

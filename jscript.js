function getcomputerchoice(){
    let k = Math.random();
    let a = 1/3;
    let b = 2/3;
    if(k < a) return "Rock";
    else if(k < b) return "Paper";
    else return "Scissors";
}
function gethumanchoice(){
    let choice = prompt("Rock Paper or Scissors?");
    return choice;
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
    if(result == 0) return ("Tie!");
    else if(result == -1){
              computerscore++;
        return ("You Lose! " + computerChoice + " beats " + humanChoice);
    }
    else{
               humanscore++;
        return ("You Win! " + humanChoice + " beats " + computerChoice);
    }
}
function playGame(){
    for(let i = 1; i <= 5; i++){
        const humanSelection = gethumanchoice();
        const computerSelection = getcomputerchoice();
        prompt(playRound(humanSelection, computerSelection));
    }
    if(humanscore > computerscore) return "You are the Champion!";
    else if(humanscore == computerscore) return "It's a Tie!";
    else return "You lose! Better luck next time!";
}
prompt(playGame());
console.log(humanscore, computerscore);

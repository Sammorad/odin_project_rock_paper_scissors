function getComputerChoice(){
    /*obtain the computers option*/
    let computerInput = Math.random();
    let computerResponse;
    if (computerInput <= 1/3){
       computerResponse = "rock";
        
    }
    else if (computerInput > (1/3) && computerInput <= (2/3)){
        computerResponse = "paper";
    }
    else{
        computerResponse = "scissors";

    }
    return {computerInput, computerResponse};
}

const computer = getComputerChoice();
const computerChoice = computer.computerResponse;
console.log("Random Number:", computer.computerInput, "Computer choice:", computerChoice);


function getHumanChoice(){
    /* function to obtain players option */
    let myChoice = prompt("Enter your chice (scissors, rock, paper)");
    return myChoice
}


let humanScore = 0;
let computerScore = 0;

const humanChoice = getHumanChoice();


function playround(humanChoice, computerChoice){
    /* main game play here */

    if (humanChoice === computerChoice){
        return "Hi, its a draw"
    }
    else if (humanChoice === "rock" && computerChoice === "scissors"){
        humanScore = humanScore + 1;
        return "Great work, you worn";
    }
    else if (humanChoice === "rock"  && computerChoice === "paper"){
        computerScore = computerScore + 1;
        return "The system got it, you can do better";
    }
    else if (humanChoice === "scissors" && computerChoice == "rock"){
        computerScore = computerScore + 1;
        return "The system got it, you can do better";
    }

    else if (humanChoice === "scissors" && computerChoice === "paper"){
        humanScore = humanScore + 1;
        return "Great work, you worn";

    }

    else if (humanChoice === "paper" && computerChoice === "scissors"){
        computerScore = computerScore + 1;
        return "The system got it, you can do better";
    }

    else if(humanChoice === "paper" && computerChoice === "rock"){
        humanScore = humanScore +1;
        return "Great work, you worn";
    }

}

console.log(playround(humanChoice, computerChoice))


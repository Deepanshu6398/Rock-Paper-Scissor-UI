let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");

const genCompChoice = () => {   
    const options = ["rock", "paper", "scissor"];
    const ranIdx = Math.floor(Math.random() *3);
    return options[ranIdx];
} 

const drawGame  = () => {
    msg.innerText = "Game was draw, Play again!";
    msg.style.backgroundColor = "#081b31";

}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin) {
      userScore++;
      userScorepara.innerText = userScore;
      msg.innerText = (`You won your ${userChoice} beats ${compChoice}`);
      msg.style.backgroundColor = "green";
    }
    
    else{
        compScore++;
        compscorepara.innerText = compScore;
        msg.innerText = (`You lose ${compChoice} beats your ${userChoice}`);
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
      // generate computer choice:
      const compChoice = genCompChoice();
      
      if(userChoice === compChoice){
        //draw condt:
        drawGame();
      } else {
        let userWin = true;
        if(userChoice === "rock") {
 // computer choice: ["paper", "scissor"]
        userWin =  compChoice === scissor ? true : false;   
        } else if(userChoice === "paper") {
        // computer choice: ["rock", "scissor"]
        userWin = compChoice === scissor ? false : true;
        } else if(userChoice === "scissor"){
            // computer choice: ["paper", "rock"]
            userWin = compChoice === rock ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
      } 
    };
    
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
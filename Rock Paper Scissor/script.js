let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")

const userScorePara = document.querySelector("#user-score")
const comScorePara = document.querySelector("#comp-score")

const getComChoice = ()=>{
    const gameOption = ["rock", "paper", "scissor"];
    const comRanIdx = Math.floor(Math.random() * 3);
    return gameOption[comRanIdx]
}

const drowGame = ()=>{
    msg.innerText = "Game drow, Play again"
    msg.style.backgroundColor = "#081b31"
}

const showWinner = (winner , userChoice , comChoice)=>{
    if(winner){
        userScore++
        userScorePara.innerText = userScore
        msg.innerText = `You win!, Your ${userChoice} beats ${comChoice}`
        msg.style.backgroundColor = "green"
    }else{
        compScore++
        comScorePara.innerText = compScore
        msg.innerText = `You lose, ${comChoice} beats your ${userChoice}`
        msg.style.backgroundColor = "red"
    }
}

const playGame = (userChoice) => {
  const comChoice = getComChoice();

  if(userChoice === comChoice){
    // Draw Game
    drowGame()
  }else{
    let userWin = true;
    if(userChoice === "paper"){
        // rock , scissor
        userWin = comChoice === "rock" ? true : false;
    }else if(userChoice === "rock"){
        // paper , scissor
        userWin = comChoice === "paper" ? false : true;
    }else {
        // rock , paper 
        userWin = comChoice === "rock" ? false : true; 
    }
    showWinner(userWin , userChoice , comChoice)
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    let userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
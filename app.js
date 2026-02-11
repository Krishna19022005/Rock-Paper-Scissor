let userScore = 0;
let compScore = 0;
let msg = document.getElementById("msg");
const choices =document.querySelectorAll(".choice");

function generateCompChoice(){
    let choiceArr =["rock","paper","scissors"];
    let rIdx = Math.floor(Math.random()*3);
    return choiceArr[rIdx];
}

function resetGame(){
    userScore=0;
    compScore=0;

    updateScores();
    msg.innerText ="Play Your Move";
}

function checkGameEnd(){
    if(userScore == 5){
        msg.innerText="You are the final Winner!";
        color.style.backgroundColor ="green";
        setTimeout(resetGame,2500);
    }else if(compScore == 5){
        msg.innerText="Computer is the final Winner!";
        color.style.backgroundColor="red";
        setTimeout(resetGame,2500);
    }else return;
}

let uScore = document.querySelector(".user");
let cScore = document.querySelector(".computer")

function updateScores(){
    uScore.innerText = userScore;
    cScore.innerText =compScore;
    checkGameEnd();
}

let color = document.querySelector(".messageContainer");
function showWinner(userWin,message){
    if(userWin){
        msg.innerText =`You Win! ${message}`;
        color.style.backgroundColor ="green";
        userScore++;
    }
    else{
        msg.innerText =`Computer Wins! ${message}`;
        color.style.backgroundColor="red";
        compScore++;
    }
    updateScores();
}

const playGame =(userChoice)=>{
    const compChoice = generateCompChoice();
    if(userChoice == compChoice){
        //Its a Draw
        msg.innerText="It's a Draw";
        color.style.backgroundColor="rgb(18, 122, 201)";
    }else{
        let userWin = true;
        let message ="";
        if(userChoice =="rock"){
            //papar & scissor
            userWin = compChoice ==="paper"?false:true;
            if(userWin) message ="Rock Beats Scissor";
            else message="Paper Beats Rock";
        }
        else if(userChoice=="paper"){
            //Rock & scissor
            userWin = compChoice ==="scissors"?false:true;
            if(userWin) message ="Paper Beats Rock";
            else message="Scissor Beats Paper";
        }
        else{
            //Rock & paper
            userWin = compChoice ==="rock"?false:true;
            if(userWin) message ="Scissor Beats Paper";
            else message="Rock Beats Scissor";
        }
        showWinner(userWin,message);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice)
    })
})

let restart = document.querySelector(".btn");
restart.addEventListener("click",()=>{
    userScore=0;
    compScore=0;

    updateScores();
    msg.innerText ="Play Your Move";
    color.style.backgroundColor = "rgb(18, 122, 201)";
})
let randomNumber = parseInt(Math.random()*100+1)
// console.log(randomNumber);
let start = new Audio('./videos/start.mpeg')
let victory = new Audio('./videos/victory.mpeg')
let loose = new Audio('./videos/loose.mpeg')

let userInput = document.querySelector("#guessField");
let submit = document.querySelector("#subt");
let resultParas = document.querySelector(".resultParas");
let guesses = document.querySelector(".guesses");
let remaining = document.querySelector(".remaining");
let lowOrHi = document.querySelector(".lowOrHi");

let scoreDisplay = document.querySelector(".score");

let p = document.createElement("p");

let prevGuess = [];
let numGuess = 1;
let playGame = true;

// for sound play
setTimeout(() => {
    start.currentTime = 1
        start.play()
}, 5000);
// for sound play
  

let score = 100;

if(playGame){
    submit.addEventListener("click",(e)=>{
        e.preventDefault();
        const guess = parseInt(userInput.value)
        console.log(guess);
        
        validateGuess(guess)
    })
}
function validateGuess(guess){
   if(isNaN(guess)){
    alert("Please enter a valid number")
   }
   else if(guess <1 || guess > 100){
    alert("No. between 1 to 100 only")
   }
   else{
    prevGuess.push(guess)
    if(numGuess === 10){
     displayGuess(guess)
     displayMessage(`Game over. Random number was ${randomNumber}`)
        //for sound play
        loose.currentTime = 0 
        loose.play()
    // for sound play
     endGame()
    }
    else{
        displayGuess(guess)
        checkGuess(guess)
    }
   }
    }

    function checkGuess(guess){
        if(guess === randomNumber){
            displayMessage(`You guessed it right the number is ${randomNumber}`);
      
    //for start play
        victory.currentTime = 0
        victory.play()
    // for start play
     
            endGame()
        }
            else if(guess < randomNumber){
                score -=10;
                scoreDisplay.innerHTML = score
                displayMessage(`Number is Tooo low`)
            }
            else if(guess > randomNumber){
                score -=10;
                scoreDisplay.innerHTML = score
                displayMessage(`Number is Tooo high`)
            }
        
    }
    function displayGuess(guess){
            userInput.value = '';
            guesses.innerHTML += `${guess}, `;
            numGuess++;
            remaining.innerHTML = `${11 - numGuess}`;
    }

    function displayMessage(message){
        lowOrHi.innerHTML = `<h2>${message}</h2>`

    }
    function endGame(){
        userInput.value = '';
        userInput.setAttribute('disabled', '');
        p.classList.add('button')
        p.innerHTML = `<h2 id="newGame" > Start new Game </h2>`;
        resultParas.appendChild(p);
        playGame = false

        newGame();
    }
    function newGame(){
        const newGameButton = document.querySelector("#newGame");
        newGameButton.addEventListener("click", (e)=>{
            randomNumber = parseInt(Math.random()*100+1)
            prevGuess = [];
            numGuess = 1;

            score = 100;
            guesses.innerHTML = ''
            remaining.innerHTML = `${11 - numGuess}`
            userInput.removeAttribute('disabled')
            resultParas.removeChild(p)

            scoreDisplay.innerHTML = score
            lowOrHi.innerHTML = ''
            userInput.value = ''
            
            
  //for start play
        start.currentTime = 0
        start.play()
    // for start play
            

            playGame = true
        })
    }






    



const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
(async ()=>{

// MAKE UI
let loadScreen = makeLoadScreen()
document.body.appendChild(loadScreen.html)
await sleep(0)

// MAKE QUESTIONS
const REPS = 5
const TIME = 10*60*1000
let questionGenerator = [
    makeGridPathQuestion,
    makeConnectionsQuestion,
    makeListAddQuestion,
    makeDotCountQuestion,
    makeAmidakujiQuestion,
    makeAdjacentQuestion
]
let questions = []
for(let i=0; i<REPS; i++){
    questionGenerator.forEach(gen=>questions.push(gen()))
}

// GENERATE QUESTIONS
for(let i=0; i<questions.length; i++){
    let q = questions[i]
    loadScreen.setProgress(i+1,questions.length)
    q.generate()
    await sleep(0)
}

// MAKE UI
let questionCounter = makeh("0/0")
let scoreCounter = makeh("0")
let timer = makeTimer()

let topBar = makehbox([questionCounter, scoreCounter, timer.html])
topBar.classList.add("topBar")
let questionArea = makevbox()

let html = makevbox([topBar,questionArea])

let countdown = makeCountdownScreen(3)
document.body.removeChild(loadScreen.html)
document.body.appendChild(countdown.html)
await countdown.countdown()

// START
document.body.removeChild(countdown.html)
document.body.appendChild(html)

let score = 0

let curQuestion = -1
function updateQuestionCounter(){
    questionCounter.innerHTML = `${curQuestion+1}/${questions.length}`
}

function incScore(){
    score+=1
    scoreCounter.innerHTML = `${score}`
}

let advanceQuestion
function setQuestion(newQuestion){
    if(curQuestion!=-1){
        questions[curQuestion].deactivate()
        questionArea.removeChild(questions[curQuestion].html)
    }
    curQuestion = newQuestion
    updateQuestionCounter()
    questionArea.appendChild(questions[curQuestion].html)
    questions[curQuestion].activate(()=>{
        advanceQuestion()
    },()=>{
        incScore()
        advanceQuestion()
    },timer.subtract)
}

advanceQuestion = ()=>{
    if(curQuestion+1==questions.length) timer.stop()
    else setQuestion(curQuestion+1)
}

function endGame(elapsedTime, penaltyTime){
    document.body.removeChild(html)
    let endScreen = makeEndScreen(score,questions.length,elapsedTime,penaltyTime)
    document.body.appendChild(endScreen)
}

timer.start(TIME,endGame)
setQuestion(0)

})()
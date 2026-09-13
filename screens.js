function makeEndScreen(score, questionCount, elapsedTime, penaltyTime){
    let scoreHTML = makeh(`${score} / ${questionCount}`)
    scoreHTML.classList.add('finalScore')
    let timeHTML = makeh(`${elapsedTime}`)
    timeHTML.classList.add('elapsedTime')
    let penaltyHTML = makeh(`${penaltyTime}`)
    penaltyHTML.classList.add('penaltyTime')
    let html = makevbox([
        scoreHTML,
        timeHTML,
        penaltyHTML
    ])
    html.classList.add('endScreen')
    return html
}

function makeLoadScreen(){
    let text = makeh("Loading ...")
    function setProgress(cur,tot){
        text.innerHTML = `Generating ${cur} / ${tot} ...`
    }
    let html = makevbox([text])
    html.classList.add('loadScreen')
    return {
        html: html,
        setProgress: setProgress
    }
}

function makeCountdownScreen(secs){
    let text = makeh()
    async function advance(){
        if(secs<=0) return
        text.innerHTML = secs
        secs-=1
        await sleep(0)
        await advance()
    }
    let html = makevbox([text])
    html.classList.add('countdown')
    return {
        html: html,
        countdown: advance
    }
}
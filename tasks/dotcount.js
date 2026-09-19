function makeDotCountQuestion(){
    let qu = new Question()

    let canvas = makeCanvas(800,600)
    let answerField = makeInput()
    let html = makevbox([canvas,answerField])
    html.classList.add('dotcount','question')
    qu.setHTML(html)
    qu.initUI = ()=>{
        answerField.focus()
    }
    
    let canvasDots
    let ans = 0
    qu.generate = ()=>{
        let dotcount = randInt(15,25)
        let ctx = canvas.getContext('2d')
        canvasDots = makeCanvasDots(canvas,dotcount)
        ctx.fillStyle = "black"
        canvasDots.drawDots()
        ans = dotcount
    }
    qu.validate = ()=>validateNumAnswer(answerField.value,ans)
    qu.penalty = 5000
    return qu
}
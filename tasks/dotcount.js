function makeDotCountQuestion(){
    let qu = new Question()

    let canvas = makeCanvas(1200,800)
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
        let dotcount = randInt(20,30)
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
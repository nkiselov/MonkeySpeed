function makeListAddQuestion(){
    let qu = new Question()

    let numberRow = makeh()
    numberRow.classList.add('numberRow')
    let answerField = makeInput()
    let html = makevbox([numberRow,answerField])
    html.classList.add('listadd','question')
    qu.setHTML(html)
    qu.initUI = ()=>{
        answerField.focus()
    }
    
    let numList = []
    let numSum = 0
    qu.generate = async ()=>{
        length = randInt(12,16)
        numList = Array(length).fill(0).map(
            ()=>randInt(2,8)
        )
        numSum = numList.reduce((x,c)=>x+c,0)
        numberRow.innerHTML = numList.join(' ')
    }
    qu.validate = ()=>validateNumAnswer(answerField.value,numSum)
    qu.penalty = 5000
    return qu
}
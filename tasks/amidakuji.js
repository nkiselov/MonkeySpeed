function makeAmidakujiQuestion(){
    let qu = new Question()

    let swapGrid = makediv()
    swapGrid.classList.add('swapGrid')
    let answerFields = []

    let html = makevbox([swapGrid])
    html.classList.add('amidakuji','question')
    qu.setHTML(html)
    let selectionArray
    qu.initUI = ()=>{
        answerFields[0].focus()
        selectionArray = makeSelectionArray(0,answerFields,[ARROW_UP,ARROW_LEFT],[ARROW_DOWN,ARROW_RIGHT])
        qu.makeArrowsListener(selectionArray.listener)
    }
    
    let answer
    qu.generate = async ()=>{
        let rowCount = 3
        let swapCount = 8 //randInt(4,6)
        swapGrid.style = `grid-template-columns: repeat(${swapCount+2}, minmax(0, 1fr));`
        for(let i=0; i<rowCount; i++){
            let txt = makeh(i+1)
            txt.style = `grid-area: ${i+1} / 1;`
            swapGrid.appendChild(txt)
            let ansField = makeInput()
            ansField.style = `grid-area: ${i+1} / ${swapCount+2};`
            ansField.readOnly = true
            ansField.addEventListener('keydown', e => {
                if(ARROW_KEYS.includes(e.key)){
                    e.preventDefault()
                    return
                }
                if (/[0-9]/.test(e.key)) {
                    ansField.value = e.key
                    selectionArray.triggerUp()
                }
            })
            swapGrid.appendChild(ansField)
            answerFields.push(ansField)
        }
        answer = Array(rowCount).fill(0).map((_,i)=>i+1)
        swaps = Array(swapCount).fill(0)
        while(true){
            visit = Array(rowCount).fill(0)
            let lp=-1,rp=-1
            for(let i=0; i<swapCount; i++){
                let l,r
                while(true){
                    l = randInt(0,rowCount-1)
                    r = randInt(0,rowCount-1)
                    if(l>r) [l,r] = [r,l]
                    if(l==r) continue
                    if(lp==l && rp==r) continue
                    break
                }
                swaps[i] = [l,r]
                for(let j=l; j<=r; j++) visit[j]++
                lp=l
                rp=r
            }
            good = true
            for(let i=0; i<rowCount; i++){
                if(visit[i]==0){
                    good = false
                    break
                }
            }
            if(good) break
        }
        for(let i=0; i<swapCount; i++){
            let swapCol = makediv()
            swapCol.classList.add('swapCol')
            let [l,r] = swaps[i]
            swapCol.style = `grid-area: ${l+1} / ${i+2} / ${r+2} / ${i+2};`
            swapGrid.appendChild(swapCol)
            while(l<r){
                [answer[l],answer[r]] = [answer[r],answer[l]]
                l++
                r--
            }
        }
    }
    qu.validate = ()=>{
        for(let i=0; i<answer.length; i++){
            if(validateNumAnswer(answerFields[i].value,answer[i])==VALIDATE_INCORRECT)
                return VALIDATE_INCORRECT
        }
        return VALIDATE_SOLVED
    }
    qu.penalty = 5000
    return qu
}
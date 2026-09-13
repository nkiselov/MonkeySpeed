function makeAdjacentQuestion(){
    let qu = new Question()
    let canvas = makeCanvas(800,600)
    let answerField = makeInput()
    let html = makevbox([canvas,answerField])
    html.classList.add('adjacent','question')
    qu.setHTML(html)
    qu.initUI = ()=>{
        answerField.focus()
    }

    let ans = 0
    qu.generate = ()=>{
        let w = 6, h = 4
        let ctx = canvas.getContext('2d')
        let grid = makeCanvasGrid(canvas,w,h)
        let arr = Array(w).fill(0).map(()=>Array(h).fill(0))
        while(true){
            let tot = 0
            for(let i=0; i<w; i++){
                for(let j=0; j<h; j++){
                    arr[i][j] = Math.random()<0.3?1:0
                    tot+=arr[i][j]
                }
            }
            if(Math.abs(tot/w/h-0.3)>0.05) continue
            break
        }
        for(let i=0; i<w; i++){
            for(let j=0; j<h; j++){
                if(arr[i][j]==1) continue
                let ne = 0
                if(i>0) ne+=arr[i-1][j]
                if(i<w-1) ne+=arr[i+1][j]
                if(j>0) ne+=arr[i][j-1]
                if(j<h-1) ne+=arr[i][j+1]
                if(ne==1) ans++
            }
        }
        ctx.fillStyle = "red"
        for(let i=0; i<w; i++){
            for(let j=0; j<h; j++){
                if(arr[i][j]==0) continue
                let bds = grid.getBounds(i,j)
                ctx.fillRect(bds.lx,bds.ly,bds.hx-bds.lx,bds.hy-bds.ly)
            }
        }
        grid.drawGrid()
        ctx.strokeStyle = "black"
        ctx.lineWidth = 1.5
        ctx.stroke()
        console.log(ans)
    }
    qu.validate = ()=>validateNumAnswer(answerField.value,ans)
    qu.penalty = 5000
    return qu
}
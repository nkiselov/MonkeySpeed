function makeConnectionsQuestion(){
    let qu = new Question()

    let canvas = makeCanvas(1200,800)
    let ctx = canvas.getContext('2d')
    let html = makevbox([canvas])
    html.classList.add('connections','question')
    qu.setHTML(html)

    let startrecall,mousedown,mousemove,mouseleave
    qu.initUI = ()=>{
        qu.makeEventListener('keydown',ev=>{
            console.log(ev)
            if (ev.code == 'Space') startrecall()
        })
        qu.makeEventListener('mousedown',ev=>mousedown(getMousePos(canvas,ev)))
        qu.makeEventListener('mousemove',ev=>{
            let pos = getMousePos(canvas,ev)
            if(pos[0]<0 || pos[0]>canvas.width || pos[1]<0 || pos[1]>canvas.height){
                mouseleave()
            }else{
                mousemove(pos)
            }
        })
    }
    
    let canvasDots
    let connections
    let dotcount
    let connectionCount
    let adj
    qu.generate = ()=>{
        dotcount = 16
        connectionCount = 8
        while(true){
            canvasDots = makeCanvasDots(canvas,dotcount,60)
            connections = []
            let paths = []
            for(let i=0; i<dotcount; i++){
                for(let j=i+1; j<dotcount; j++){
                    paths.push([
                        dist(canvasDots.getDot(i),canvasDots.getDot(j)),
                        i,j
                    ])
                }
            }
            paths.sort((a,b)=>a[0]-b[0])
            console.log(paths)
            let cur = 0
            while(cur<paths.length && connections.length<connectionCount){
                if(prob(0.6)){
                    cur++
                    continue
                }
                let [d,i,j] = paths[cur]
                good = true
                for(let con of connections){
                    if(con==[i,j] || lineIntersect(
                        canvasDots.getDot(con[0]),
                        canvasDots.getDot(con[1]),
                        canvasDots.getDot(i),
                        canvasDots.getDot(j)
                    )){
                        good = false
                        break
                    }
                }
                if(!good){
                    cur++
                    continue
                }
                connections.push([i,j])
            }
            if(connections.length==connectionCount) break
        }
        ctx.fillStyle = "black"
        ctx.strokeStyle = "blue"
        for(let con of connections){
            let a = canvasDots.getDot(con[0])
            let b = canvasDots.getDot(con[1])
            ctx.beginPath()
            ctx.moveTo(a[0],a[1])
            ctx.lineTo(b[0],b[1])
            ctx.stroke()
        }
        canvasDots.drawDots()
        adj = Array(dotcount).fill(0).map(()=>Array(dotcount).fill(false))
        let userCon = []
        function flipCon(a, b){
            if(a==b) return
            adj[a][b] = !adj[a][b]
            adj[b][a] = !adj[b][a]
            userCon = []
            for(let i=0; i<dotcount; i++){
                for(let j=i+1; j<dotcount; j++){
                    if(adj[i][j]) userCon.push([i,j])
                }
            }
        }
        let recallStarted = false
        let selectPoint = -1
        let dragPos
        function renderCanvas(){
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            if(selectPoint!=-1)
                canvasDots.drawDots(dragPos,"blue")
            else canvasDots.drawDots()
            for(let con of userCon){
                let a = canvasDots.getDot(con[0])
                let b = canvasDots.getDot(con[1])
                ctx.beginPath()
                ctx.moveTo(a[0],a[1])
                ctx.lineTo(b[0],b[1])
                ctx.stroke()
            }
            if(selectPoint!=-1){
                let a = canvasDots.getDot(selectPoint)
                let b = dragPos
                ctx.beginPath()
                ctx.moveTo(a[0],a[1])
                ctx.lineTo(b[0],b[1])
                ctx.stroke()
            }
        }
        startrecall = ()=>{
            recallStarted = true
            renderCanvas()
        }
        mousedown = pos=>{
            if(!recallStarted) return
            if(selectPoint==-1){
                selectPoint = canvasDots.getNearDotIndex(pos)
                dragPos = pos
            }else{
                let pointTo = canvasDots.getNearDotIndex(pos)
                if(pointTo>=0) flipCon(selectPoint,pointTo)
                selectPoint = -1
            }
            renderCanvas()
        }
        mousemove = pos=>{
            if(!recallStarted) return
            dragPos = pos
            renderCanvas()
        }
        mouseleave = ()=>{
            if(!recallStarted) return
            selectPoint = -1
            renderCanvas()
        }
    }

    qu.validate = ()=>{
        for(let con of connections){
            if(!adj[con[0]][con[1]]) return VALIDATE_INCORRECT
        }
        let selectCount = 0
        for(let i=0; i<dotcount; i++){
            for(let j=i+1; j<dotcount; j++){
                if(adj[i][j]) selectCount+=1
            }
        }
        if(selectCount>connectionCount) return VALIDATE_INCORRECT
        return VALIDATE_SOLVED
    }
    qu.penalty = 5000
    return qu
}
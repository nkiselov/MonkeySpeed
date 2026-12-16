function makeGridPathQuestion(){
    let qu = new Question()
    
    let canvas = makeCanvas(1200,800)
    let ctx = canvas.getContext('2d')
    let html = makevbox([canvas])
    html.classList.add('gridpath','question')
    qu.setHTML(html)
    let arrowListener
    qu.initUI = ()=>{
        qu.makeArrowsListener(arrowListener)
    }

    let ans, grid, curX, curY
    qu.generate = ()=>{
        let w = 4, h = 4
        grid = makeCanvasGrid(canvas,w,h)
        let arr = Array(w).fill(0).map(()=>Array(h).fill(0))
        let dp, startPos
        while(true){
            dp = Array(w).fill(0).map(()=>Array(h).fill(0).map(()=>Array(4).fill(0).map(()=>[-1,null])))
            for(let i=0; i<w; i++){
                for(let j=0; j<h; j++){
                    arr[i][j] = prob(0.5)?1:-1
                }
            }
            function dfs(x,y,d){
                if(dp[x][y][d][0]>=0)
                    return dp[x][y][d]
                dp[x][y][d] = [Infinity,[x,y]]
                let nd = (d+arr[x][y]+4)%4
                let nx = x+dirs[nd][0]
                let ny = y+dirs[nd][1]
                if(nx<0 || nx>=w || ny<0 || ny>=h){
                    dp[x][y][d] = [1,[x,y]]
                }else{
                    let res = dfs(nx,ny,nd)
                    dp[x][y][d]=[res[0]+1,res[1]]
                }
                return dp[x][y][d]
            }
            let curMax = 0
            let pos
            for(let i=0; i<w; i++){
                for(let j=0; j<h; j++){
                    for(let d=0; d<4; d++){
                        dfs(i,j,d)
                        if(dp[i][j][d][0]!=Infinity && dp[i][j][d][0]>curMax){
                            curMax = dp[i][j][d][0]
                            pos = [i,j,d]
                        }
                    }
                }
            }
            if(curMax<15) continue
            startPos = pos
            ans = dp[pos[0]][pos[1]][pos[2]][1]
            break
        }
        curX = startPos[0]
        curY = startPos[1]
        let render = ()=>{
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = "black"
            ctx.lineWidth = 1.5
            grid.drawGrid()
            for(let i=0; i<w; i++){
                for(let j=0; j<h; j++){
                    if(arr[i][j]==1) ctx.strokeStyle = "red"
                    else ctx.strokeStyle = "blue"
                    let bds = grid.getBounds(i,j)
                    drawRotationArrow(ctx,[(bds.lx+bds.hx)/2,(bds.ly+bds.hy)/2],(bds.hx-bds.lx)/2*0.7,arr[i][j])
                }
            }
            ctx.strokeStyle = "black"
            ctx.lineWidth = 3
            let bds = grid.getBounds(startPos[0],startPos[1])
            drawDirectionIndicator(ctx,[(bds.lx+bds.hx)/2,(bds.ly+bds.hy)/2],(bds.hx-bds.lx)/2*0.3,startPos[2],true)
            ctx.strokeStyle = "green"
            ctx.lineWidth = 3
            grid.highlightCell(curX,curY)
        }
        render()
        arrowListener = ar=>{
            switch(ar){
                case ARROW_RIGHT:
                    if(curX+1<w){
                        curX+=1
                        render()
                    }
                    break
                case ARROW_LEFT:
                    if(curX>0){
                        curX-=1
                        render()
                    }
                    break
                case ARROW_UP:
                    if(curY>0){
                        curY-=1
                        render()
                    }
                    break
                case ARROW_DOWN:
                    if(curY+1<h){
                        curY+=1
                        render()
                    }
                    break
            }
        }
    }
    qu.validate = ()=>{
        if(curX!=ans[0]) return VALIDATE_INCORRECT
        if(curY!=ans[1]) return VALIDATE_INCORRECT
        return VALIDATE_SOLVED
    }
    qu.penalty = 5000
    return qu
}
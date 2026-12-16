function makeCanvasDots(canvas,dotcount,spacing = 40){
    let ctx = canvas.getContext('2d')
    let width = canvas.width
    let height = canvas.height
    const inset = 0.05
    let lx = width*inset, hx = width*(1-inset)
    let ly = height*inset, hy = height*(1-inset)
    let dots = []
    while(dots.length<dotcount){
        let newDot = [randFloat(lx,hx),randFloat(ly,hy)]
        let good = true
        for(const curDot of dots){
            if(dist(curDot,newDot)<spacing){
                good=false
                break
            }
        }
        if(good) dots.push(newDot)
    }
    return {
        getDot: i => dots[i],
        drawDots: (pos=null,fillStyle=null) => {
            dots.forEach(dot=>{
                let curFill = ctx.fillStyle
                if(pos && dist(dot,pos)<spacing/2)
                    ctx.fillStyle = fillStyle
                ctx.beginPath()
                ctx.arc(dot[0],dot[1],6,0,2*Math.PI)
                ctx.fill()
                ctx.fillStyle = curFill
            })
        },
        getNearDotIndex: pos => {
            for(let i=0; i<dots.length; i++){
                if(dist(pos,dots[i])<spacing/2){
                    return i
                }
            }
            return -1
        }
    }
}
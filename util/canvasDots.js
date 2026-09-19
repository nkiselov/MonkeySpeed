function makeCanvasDots(canvas,dotcount){
    let ctx = canvas.getContext('2d')
    let width = canvas.width
    let height = canvas.height
    const inset = 0.05
    const spacing = 40
    let lx = width*inset, hx = width*(1-inset)
    let ly = height*inset, hy = height*(1-inset)
    let dots = []
    function dist(pt0,pt1){
        let dx = pt1[0]-pt0[0]
        let dy = pt1[1]-pt0[1]
        return Math.sqrt(dx*dx+dy*dy)
    }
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
        drawDots: () => {
            dots.forEach(dot=>{
                ctx.beginPath()
                ctx.arc(dot[0],dot[1],4,0,2*Math.PI)
                ctx.fill()
            })
        }
    }
}
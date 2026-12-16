function makeCanvasGrid(canvas,w,h){
    let ctx = canvas.getContext('2d')
    let width = canvas.width
    let height = canvas.height
    const inset = 0.05
    let lx = width*inset, hx = width*(1-inset)
    let ly = height*inset, hy = height*(1-inset)
    let dv = (hy-ly)-h/w*(hx-lx)
    if(dv>0){
        hy-=dv/2
        ly+=dv/2
    }
    dv = (hx-lx)-w/h*(hy-ly)
    if(dv>0){
        hx-=dv/2
        lx+=dv/2
    }
    let cellSize = (hx-lx)/w
    function getIntersection(i,j){
        return {x: lx+i*cellSize, y: ly+j*cellSize}
    }
    function getBounds(i,j){
        return {
            lx: lx+i*cellSize,
            hx: lx+i*cellSize+cellSize,
            ly: ly+j*cellSize,
            hy: ly+j*cellSize+cellSize
        }
    }
    return {
        getBounds: getBounds,
        getIntersection: getIntersection,
        drawGrid: () => {
            for(let i=0; i<=w; i++){
                let from = getIntersection(i,0)
                let to = getIntersection(i,h)
                ctx.moveTo(from.x,from.y)
                ctx.lineTo(to.x,to.y)
            }
            for(let j=0; j<=h; j++){
                let from = getIntersection(0,j)
                let to = getIntersection(w,j)
                ctx.moveTo(from.x,from.y)
                ctx.lineTo(to.x,to.y)
            }
            ctx.stroke()
        },
        highlightCell: (i,j) => {
            let bds = getBounds(i,j)
            ctx.beginPath()
            ctx.moveTo(bds.lx,bds.ly)
            ctx.lineTo(bds.hx,bds.ly)
            ctx.lineTo(bds.hx,bds.hy)
            ctx.lineTo(bds.lx,bds.hy)
            ctx.lineTo(bds.lx,bds.ly)
            ctx.stroke()
        }
    }
}
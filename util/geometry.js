function dist(pt0,pt1){
    let dx = pt1[0]-pt0[0]
    let dy = pt1[1]-pt0[1]
    return Math.sqrt(dx*dx+dy*dy)
}

// a--b / c--d
function lineIntersect(a,b,c,d){
    const EPS = 1e-3
    let mat = [[b[0]-a[0],c[0]-d[0]],[b[1]-a[1],c[1]-d[1]]]
    let det = mat[0][0]*mat[1][1]-mat[0][1]*mat[1][0]
    let vec = [c[0]-a[0],c[1]-a[1]]
    let t = (vec[0]*mat[1][1]-vec[1]*mat[0][1])/det
    let u = (vec[0]*(-mat[1][0])+vec[1]*mat[0][0])/det
    if(Math.abs(det)<dist(a,b)*dist(c,d)*0.2){
        if(t>-0.1 && t<1.1) return true
        if(u>-0.1 && u<1.1) return true
    }
    if(t<EPS || t>1-EPS) return false
    if(u<EPS || u>1-EPS) return false
    return true
}

function getMousePos(canvas, event) {
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    return [(event.clientX - rect.left) * scaleX,
        (event.clientY - rect.top) * scaleY]
}

const dirs = [[1,0],[0,-1],[-1,0],[0,1]]
function drawDirectionIndicator(ctx,center,size,direction,shiftTip=false){
    let dvec = dirs[direction]
    dvec = [dvec[0]*size,dvec[1]*size]
    let odvec = [-dvec[1],dvec[0]]
    let shft = [0,0]
    if(shiftTip) shft = [dvec[0]/Math.sqrt(2),dvec[1]/Math.sqrt(2)]
    ctx.beginPath()
    ctx.moveTo(center[0]-dvec[0]+odvec[0]+shft[0],center[1]-dvec[1]+odvec[1]+shft[1])
    ctx.lineTo(center[0]+shft[0],center[1]+shft[1])
    ctx.lineTo(center[0]-dvec[0]-odvec[0]+shft[0],center[1]-dvec[1]-odvec[1]+shft[1])
    ctx.stroke()
}

function drawRotationArrow(ctx,center,size,orient){
    ctx.beginPath();
    ctx.arc(center[0], center[1], size, orient==1?-Math.PI:-3*Math.PI/2, orient==1?Math.PI/2:0);
    ctx.stroke();
    if(orient==1) drawDirectionIndicator(ctx,[center[0]-size,center[1]],size/4,3)
    else drawDirectionIndicator(ctx,[center[0]+size,center[1]],size/4,3)
}
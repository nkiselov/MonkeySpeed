function makeSelectionArray(curInd, elems, arrows_minus, arrows_plus){
    elems[curInd].focus()
    return arrow=>{
        if(arrows_minus.includes(arrow) && curInd>0) curInd-=1
        if(arrows_plus.includes(arrow) && curInd<elems.length-1) curInd+=1
        elems[curInd].focus()
    }
}
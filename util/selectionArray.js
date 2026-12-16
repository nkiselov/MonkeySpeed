function makeSelectionArray(curInd, elems, arrows_minus, arrows_plus){
    elems[curInd].focus()
    return {
        triggerUp: ()=>{
            if(curInd<elems.length-1) curInd+=1
            elems[curInd].focus()
        },
        triggerDown: ()=>{
            console.log(curInd)
            if(curInd>0) curInd-=1
            elems[curInd].focus()
        },
        listener: arrow=>{
            if(arrows_minus.includes(arrow) && curInd>0) curInd-=1
            if(arrows_plus.includes(arrow) && curInd<elems.length-1) curInd+=1
            elems[curInd].focus()
        }
    }
}

// function makeSelectionGrid(curRow, curCol, elems, arrow_row_minus, arrow_row_plus, arrow_col_minus, arrow_col_plus){
//     elems[curRow][curCol].focus()
// }
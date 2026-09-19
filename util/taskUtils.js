function validateNumAnswer(txtAns,ans){
    let intAns = Number.parseInt(txtAns)
    if(!intAns) return VALIDATE_INCORRECT
    if(intAns!=ans) return VALIDATE_INCORRECT
    return VALIDATE_SOLVED
}

function randInt(low,high){
    return Math.floor(Math.random()*(high-low+1))+low
}

function prob(p){
    return Math.random()<p
}

function randFloat(low,high){
    return Math.random()*(high-low)+low
}
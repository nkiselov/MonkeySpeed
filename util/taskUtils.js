function validateNumAnswer(txtAns,ans){
    let intAns = Number.parseInt(txtAns)
    if(!intAns) return VALIDATE_INCORRECT
    if(intAns!=ans) return VALIDATE_INCORRECT
    return VALIDATE_SOLVED
}
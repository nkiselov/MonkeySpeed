function makeh(txt){
    let el = document.createElement('h')
    if(txt) el.innerHTML = txt
    return el
}

function makediv(chld){
    let div = document.createElement('div')
    if(chld) chld.forEach(el=>div.appendChild(el))
    return div
}

function makehbox(chld){
    let div = makediv(chld)
    div.className = 'hbox'
    return div
}

function makevbox(chld){
    let div = makediv(chld)
    div.className = 'vbox'
    return div
}

function makeInput(numeric=true){
    let el = document.createElement('input')
    el.type = numeric?"number":"text"
    return el
}

function makeCanvas(width,height){
    let canv = document.createElement('canvas')
    canv.width = width
    canv.height = height
    return canv
}
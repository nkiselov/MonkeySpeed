function makeTimer(){
    let text = makeh()
    function fmtTime(time){
        let min = Math.floor(time/60000).toString()
        let sec = Math.floor((time%60000)/1000).toString()
        let sub = Math.floor((time%1000)/10).toString()
        return`${min}:${sec.padStart(2,'0')}.${sub.padStart(2,'0')}`
    }
    text.innerHTML = fmtTime(0)
    let running = false
    let startTime, endTime, ondone, interval, totalSub
    function stop(){
        if(interval) clearInterval(interval);
        text.innerHTML = fmtTime(0)
        running = false
        ondone(fmtTime(Date.now()-startTime), fmtTime(totalSub))
    }
    function updateTime(){
        if(!running) return
        let rem = endTime-Date.now()
        if(rem<0){
            stop()
            return
        }
        text.innerHTML = fmtTime(rem)
    }
    return {
        start: (time,ondonec) => {
            if(running) return
            ondone = ondonec;
            running = true
            totalSub = 0
            startTime = Date.now()
            endTime = time+startTime
            updateTime()
            interval = setInterval(updateTime,10)
        },
        stop: stop,
        html: text,
        subtract: time =>{
            endTime-=time
            totalSub+=time
        }
    }
}
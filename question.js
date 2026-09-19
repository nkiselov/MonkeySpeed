ARROW_LEFT = "ArrowLeft"
ARROW_RIGHT = "ArrowRight"
ARROW_UP = "ArrowUp"
ARROW_DOWN = "ArrowDown"
ARROW_KEYS = [ARROW_LEFT, ARROW_RIGHT, ARROW_UP, ARROW_DOWN]
ENTER_KEY = "Enter"
VALIDATE_INCORRECT = "Incorrect"
VALIDATE_PARTIAL = "Partial"
VALIDATE_SOLVED = "Solved"

class Question{
    constructor(){
        this.listeners = []

        // Must be assigned by the question generator
        this.html = null
        this.generate = null
        this.initUI = null
        this.validate = null
        this.penalty = null
    }

    setHTML(html){
        this.html = html
        this.html.hidden = true
    }

    makeEventListener(event, listener){
        document.addEventListener(event, listener)
        this.listeners.push([event,listener])
    }

    makeArrowsListener(listener){
        this.makeEventListener('keydown',event=>{
            switch (event.key) {
                case ARROW_LEFT: 
                case ARROW_RIGHT:
                case ARROW_UP:
                case ARROW_DOWN:
                    listener(event.key)
                    break
            }
        })
    }

    activate(questionSkipped, questionSolved, addPenalty){
        this.initUI()
        this.makeEventListener('keydown',event=>{
            if(event.key==ENTER_KEY){
                if (event.shiftKey) {
                    questionSkipped()
                    return
                }
                switch(this.validate()){
                    case VALIDATE_INCORRECT:
                        addPenalty(this.penalty)
                        break
                    case VALIDATE_SOLVED:
                        questionSolved()
                        break
                }
            }
        })
        this.html.hidden = false
    }

    deactivate(){
        this.listeners.forEach(([event,listener])=>{
            document.removeEventListener(event,listener)
        })
        this.html.hidden = true
    }
}
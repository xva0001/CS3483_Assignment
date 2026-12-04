import p5 from "p5"



let global_event = ["v", "m", "p", "e"]

let current = global_event[0]


const keyPressed = (p: p5) => {
    for (let i = 0; i < global_event.length; i++) {
        if (global_event[i] == p.key) {
            current = global_event[i]
        }
    }
}

export {keyPressed as EventKeyPressed}
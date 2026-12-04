import p5 from "p5";
import { registeredEvent } from "./setup";
import { getCurrentModeNumber } from "./EventHookByKey";




export const fnDraw = (p: p5) => {

        let eh = registeredEvent[getCurrentModeNumber()]
        
        eh.setP5(p)

        eh.renderImageHook()
        eh.setP5(p)
        eh.renderVideoHook()
        eh.setP5(p)
        eh.preRunHook()
        eh.setP5(p)
        eh.onRunHook()
        eh.setP5(p)
        eh.postRunHook()
}
// const fnMapImagePoint = (p: p5, x: number, y: number) => {
//         p.push()
//         p.resetMatrix()//restore to global zero point
//         p.fill(0, 255, 0);
//         p.noStroke();
//         p.circle(global_Img_p5.width-x, y, 10);
//         p.pop()
// }




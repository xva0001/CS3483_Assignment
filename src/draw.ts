import p5 from "p5";
import { isSetUpOK, registeredEvent } from "./setup";
import { getCurrentModeNumber } from "./EventHookByKey";




export const fnDraw = (p: p5) => {

        p.background(0)

        let eh = registeredEvent[getCurrentModeNumber()]

        eh.setP5(p)


        eh.renderImageHook()

        eh.renderVideoHook()

        eh.preRunHook()

        eh.onRunHook()

        eh.postRunHook()


        p.push();
        p.resetMatrix();
        p.noStroke();

        p.textSize(15);
        p.textAlign(p.LEFT, p.CENTER);
        if (!isSetUpOK) {
                p.fill(0, 0, 0, 180);
                p.rect(10, 10, 210, 34, 6);

                p.fill(255, 210, 0);
                p.text("Loading AI Models...", 22, 27);
        } else {
                // p.fill(0, 255, 120);
                // p.text("Ready! (e / v / m / p)", 22, 27);
        }
        p.pop();

}
// const fnMapImagePoint = (p: p5, x: number, y: number) => {
//         p.push()
//         p.resetMatrix()//restore to global zero point
//         p.fill(0, 255, 0);
//         p.noStroke();
//         p.circle(global_Img_p5.width-x, y, 10);
//         p.pop()
// }




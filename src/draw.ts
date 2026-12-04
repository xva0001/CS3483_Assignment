import p5 from "p5";
import { global_Img_p5, global_Video_p5, global_hand_p5 } from "./setup";



export const fnDraw = (p: p5) => {
        p.image(global_Img_p5,0,0)
        p.push()
        p.translate(global_Img_p5.width * 2, 0)
        p.scale(-1, 1);
        p.image(global_Video_p5, 0, 0)
        const hands = global_hand_p5
        for (let i = 0; i < hands.length; i++) {
                let hand = hands[i];
                let pe = { x: 0, y: 0 }
                pe.x = hand.keypoints[8].x
                pe.y = hand.keypoints[8].y
                p.fill(0, 255, 0);
                p.noStroke();
                p.circle(pe.x, pe.y, 10);        
                fnMapImagePoint(p,pe.x,pe.y)
        }
        p.pop()

}

const fnMapImagePoint = (p: p5, x: number, y: number) => {
        p.push()
        p.resetMatrix()//restore to global zero point
        p.fill(0, 255, 0);
        p.noStroke();
        p.circle(global_Img_p5.width-x, y, 10);
        p.pop()

}


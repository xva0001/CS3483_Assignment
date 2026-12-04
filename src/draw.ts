import p5 from "p5";
import { global_Img_p5, global_Video_p5, global_hand_p5 } from "./setup";



export const fnDraw = (p: p5) => {
        p.image(global_Img_p5,0,0)
        // p.background(220);
        // p.circle(200, 200, 50);
        // p.fill(255,0,0)
        // p.rect(global_Img_p5.width,0,global_Img_p5.width,global_Img_p5.height)
        p.push()
        p.translate(global_Img_p5.width * 2, 0)
        p.scale(-1, 1);
        p.image(global_Video_p5, 0, 0)

        const hands = global_hand_p5
        for (let i = 0; i < hands.length; i++) {
                let hand = hands[i];
                // for (let j = 0; j < hand.keypoints.length; j++) {
                //         let keypoint = hand.keypoints[j];
                //         p.fill(0, 255, 0);
                //         p.noStroke();
                //         p.circle(keypoint.x, keypoint.y, 10);
                // }
                //get point 8 (x,y)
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
        //don't
        p.pop()//restore to global zero point
        
        p.fill(0, 255, 0);
        p.noStroke();
        p.circle(global_Img_p5.width-x, y, 10);
        p.push()

}
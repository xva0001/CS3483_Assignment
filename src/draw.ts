import p5 from "p5";
import { global_Img_p5 } from "./setup";


export const fnDraw=(p:p5)=>{
        // p.background(220);
        // p.circle(200, 200, 50);
        p.fill(255,0,0)
        p.rect(global_Img_p5.width,0,global_Img_p5.width,global_Img_p5.height)
}
// src/ViewEventHanlder.ts
import { EventHook } from "./EventHookByKey";


import { global_hand_p5, global_Img_p5, global_Video_p5 } from "./setup";

export class ViewEventHanlder extends EventHook {
    private blurredImg: any = null;
    //private boxSize = 120; 
    private radius = 60;
    renderImageHook() {
        if (!global_Img_p5) return;

        
        if (!this.blurredImg) {
            this.blurredImg = global_Img_p5.get();
            this.blurredImg.filter(this.p5Obj.BLUR, 6); 
        }

        this.p5Obj.push();
        this.p5Obj.resetMatrix();
        this.p5Obj.image(this.blurredImg, 0, 0);
        this.p5Obj.pop();
    }

    onRunHook() {
        const p = this.p5Obj;
        if (!global_Img_p5 || !global_Video_p5 || !global_hand_p5 || global_hand_p5.length === 0) return;

        const pe = global_hand_p5[0].keypoints[8];
        if (!pe) return;


        p.push();
        this.setVideoCoordinateSystem();
        p.fill(0, 255, 255);
        p.noStroke();
        p.circle(pe.x, pe.y, 10);
        p.pop();


        const imgX = global_Img_p5.width - pe.x;
        const imgY = pe.y;


        // const half = this.boxSize / 2;
        // const x1 = p.constrain(imgX - half, 0, global_Img_p5.width);
        // const y1 = p.constrain(imgY - half, 0, global_Img_p5.height);
        // const x2 = p.constrain(imgX + half, 0, global_Img_p5.width);
        // const y2 = p.constrain(imgY + half, 0, global_Img_p5.height);
        // const w = x2 - x1;
        // const h = y2 - y1;

        p.push();
        p.resetMatrix();


        // if (w > 0 && h > 0) {
        //     p.image(global_Img_p5, x1, y1, w, h, x1, y1, w, h)
        //     p.noFill();
        //     p.stroke(0, 255, 255);
        //     p.strokeWeight(2);
        //     p.circle(x1, y1, 50);
        // }
        const ctx = p.drawingContext as CanvasRenderingContext2D;
        ctx.save();
        ctx.beginPath();
        ctx.arc(imgX, imgY, this.radius, 0, Math.PI * 2);
        ctx.clip();
        p.image(global_Img_p5, 0, 0); 

        ctx.restore();          

        p.fill(255, 0, 0);
        p.noStroke();
        p.circle(imgX, imgY, 8);

        p.pop();
    }
}
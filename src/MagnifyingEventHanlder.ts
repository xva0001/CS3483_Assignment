// src/MagnifyEventHandler.ts
import { EventHook } from "./EventHookByKey";
import { global_hand_p5, global_Img_p5, global_Video_p5 } from "./setup";

export class MagnifyEventHandler extends EventHook {
    private radius = 70;         
    private minThreshold = 40;   
    private maxZoom = 4.0;       
    private sensitivty = 0.015

    onRunHook() {
        const p = this.p5Obj;
        if (!global_Img_p5 || !global_Video_p5 || !global_hand_p5 || global_hand_p5.length === 0) return;

        const thumb = global_hand_p5[0].keypoints[4]; 
        const index = global_hand_p5[0].keypoints[8]; 
        if (!thumb || !index) return;

        
        p.push();
        this.setVideoCoordinateSystem();
        p.fill(0, 255, 255);
        p.noStroke();
        p.circle(thumb.x, thumb.y, 10);
        p.circle(index.x, index.y, 10);
        p.pop();

        
        const tx = global_Img_p5.width - thumb.x;
        const ty = thumb.y;
        const ix = global_Img_p5.width - index.x;
        const iy = index.y;

        
        const mx = (tx + ix) / 2;
        const my = (ty + iy) / 2;
        const dist_two = p.dist(tx, ty, ix, iy);

        
        let zoom = 1;
        if (dist_two > this.minThreshold) {
            zoom = p.constrain(1 + (dist_two - this.minThreshold) * this.sensitivty, 1, this.maxZoom);
        }

        p.push();
        p.resetMatrix();

        
        const ctx = p.drawingContext as CanvasRenderingContext2D;
        ctx.save();
        ctx.beginPath();
        ctx.arc(mx, my, this.radius, 0, Math.PI * 2);
        ctx.clip();

        
        p.push();
        p.translate(mx, my);
        p.scale(zoom);
        p.translate(-mx, -my);
        p.image(global_Img_p5, 0, 0);
        p.pop();

        ctx.restore();

        
        p.noFill();
        p.stroke(0, 255, 255);
        p.strokeWeight(2);
        p.circle(mx, my, this.radius * 2);

        
        p.fill(255, 0, 0);
        p.noStroke();
        p.circle(tx, ty, 8);
        p.circle(ix, iy, 8);

        p.pop();
    }
}
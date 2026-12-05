
import { EventHook } from "./EventHookByKey";
import { global_hand_p5, global_Img_p5, global_Video_p5 } from "./setup";

export class IFDEventHanlder extends EventHook {


    //     renderImageHook(): void {
    //     super.renderImageHook()

    // }
    // setCoordiateZeroToVideo() {
    //     super.setCoordiateZeroToVideo()
    // }
    // renderVideoHook() {
    //     super.renderVideoHook()
    // }
private pe:any;
onRunHook() {
    this.pe = null; 

    const p = this.p5Obj;
    const hands$1 = global_hand_p5;
    if (!global_Img_p5 || !global_Video_p5) return;

    p.push();
    this.setVideoCoordinateSystem();
    p.fill(0, 255, 255);
    p.noStroke();
    for (let i = 0; i < hands$1.length; i++) {
        this.pe = hands$1[i].keypoints[8];
        p.circle(this.pe.x, this.pe.y, 10);
    }
    p.pop();
}

postRunHook() {
    if (!this.pe || !global_Img_p5) return; 

    const p = this.p5Obj;
    p.push();
    p.resetMatrix();
    p.fill(0, 255, 0);
    p.noStroke();
    p.circle(global_Img_p5.width - this.pe.x, this.pe.y, 10);
    p.pop();
}




}
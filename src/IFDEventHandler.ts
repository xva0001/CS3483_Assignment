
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

onRunHook(): void {
    const p = this.p
    const hands = global_hand_p5
    if (!global_Img_p5 || !global_Video_p5) return

    p.push()
    this.setVideoCoordinateSystem()   // translate(2W, 0) + scale(-1, 1) ← 唯一需要的轉換
    p.fill(0, 255, 255)
    p.noStroke()
    for (let i = 0; i < hands.length; i++) {
        const pe = hands[i].keypoints[8]   // 0～540 / 0～360，跟 video 同一空間
        p.circle(pe.x, pe.y, 10)
    }
    p.pop()
}
    postRunHook(): void {
        
        
        // try {
        //     console.log(this.pe)
        // } catch (error) {
            
        // }
        // let pe = this.pe
        // let p = this.p
        // let x = this.pe.x
        // let y =this.pe.y
        // p.push()
        // p.resetMatrix()
        // p.fill(0, 255, 0);
        // p.noStroke();
        // p.circle(global_Img_p5.width-x, y, 10);
        // p.pop()
    }




}
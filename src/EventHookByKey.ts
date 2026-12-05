import p5 from "p5"
import { global_Img_p5, global_Video_p5 } from "./setup";



let global_event = ["e","v", "m", "p", ]

let current = global_event[0]
let modeNumber = 0

const keyPressed = (p: p5) => {
    for (let i = 0; i < global_event.length; i++) {
        if (global_event[i].toUpperCase() == p.key.toUpperCase()) {
            current = global_event[i]
            modeNumber = i
        }
    }
}
const fnGetModeNumber = ()=>{
    return modeNumber
}
export {fnGetModeNumber as getCurrentModeNumber}

export { keyPressed as EventKeyPressed }

export class EventHook {
    p5Obj: p5;
    constructor(p1: p5) {
        this.p5Obj = p1
    }
    setP5(p1:p5){
        this.p5Obj =p1
    }

    getCurrentMode(){
        return current
    }

    preRunHook() {

    }

    onRunHook() {

    }

    postRunHook() {

    }

    renderImageHook(){
        this.p5Obj.push()
        this.p5Obj.resetMatrix()
        this.p5Obj.image(global_Img_p5, 0, 0)
        this.p5Obj.pop()

    }
    setCoordiateZeroToVideo() {
        this.p5Obj.translate(global_Img_p5.width * 2, 0)
    }

    // 影片區塊真正使用的座標系：原點移到右半邊，並水平鏡像。
    // 任何要畫在 video 上的東西（包含 keypoint）都必須用這個座標系，
    // 否則呼叫 setCoordiateZeroToVideo() 之後再畫，x 會落在 2*width 之外（畫布外）。
    setVideoCoordinateSystem() {
        this.setCoordiateZeroToVideo()
        this.p5Obj.scale(-1, 1)
    }

    renderVideoHook() {
        
        let p = this.p5Obj
        p.push()
        this.setVideoCoordinateSystem()
        p.image(global_Video_p5, 0, 0)
        p.pop()
    }
}

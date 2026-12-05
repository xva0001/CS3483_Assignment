import p5 from "p5";

import img from "./assets/testing.jpg"
import { EventHook } from "./EventHookByKey";
import { IFDEventHanlder } from "./IFDEventHandler";
import { ViewEventHanlder } from "./ViewEventHanlder";
import { MagnifyEventHandler } from "./MagnifyingEventHanlder";
import { PoseEventHanlder } from "./PoseEventHanlder";


let vi :p5.Element ;

let handModel;

let hands:any[] = []

let gImg_p5 : p5.Image

export let isSetUpOK= false

const eventHookArray:EventHook[] = []

export const fnSetup = async (p:p5)=>{
    const tgimg = await p.loadImage(img)
    gImg_p5 = tgimg
    p.createCanvas(tgimg.width*2 ,tgimg.height)
    p.image(tgimg,0,0)  
    await fnMLSetUp(p,tgimg)
    await fnEventSetUp(p)
    isSetUpOK =true
}

//callback
const gotHands = (result:any)=>{
    hands = result
}

const fnMLSetUp = async (p:p5,img:p5.Image)=>{

    // ml5.handPose() 是「同步」回傳一個 HandPose 實例，並不是 Promise，
    // 所以 await ml5.handPose() 不會等模型載入完成；要等 handModel.ready。
    // 若不等，detectStart() 會用到還是 null 的 model，偵測迴圈直接爆掉，
    // hands 就永遠是空陣列（之後畫面上就不會有任何 keypoint）。
    const model = await ml5.handPose({maxHands:1,});
    handModel = model;

    vi =p.createCapture(p.VIDEO)
    vi.size(img.width,img.height)
    vi.hide()

    handModel.detectStart(vi,gotHands)
}


const fnEventSetUp=async(p:p5)=>{
    const poseEventHanlder = new PoseEventHanlder(p)

    await poseEventHanlder.initBodyPose()

    eventHookArray.push(new IFDEventHanlder(p))
    eventHookArray.push(new ViewEventHanlder(p))
    eventHookArray.push(new MagnifyEventHandler(p))
    eventHookArray.push(poseEventHanlder)

}
export interface AppContext {
    p: p5
    img: p5.Image
    video: p5.Element
    getHands: () => any[]
}


export {hands as global_hand_p5}
export {vi as global_Video_p5}
export { gImg_p5 as global_Img_p5 };

export  {eventHookArray as registeredEvent}
import p5 from "p5";

import img from "./assets/testing.jpg"


let vi :p5.Element ;

let handModel;

let hands:any[] = []

let gImg_p5 : p5.Image
export const fnSetup = async (p:p5)=>{
    
    const tgimg = await p.loadImage(img)
    gImg_p5 = tgimg
    
    p.createCanvas(tgimg.width*2 ,tgimg.height)
    p.image(tgimg,0,0)  
    await fnMLSetUp(p,tgimg)
}

//callback
const gotHands = (result:any)=>{
    hands = result
}

const fnMLSetUp = async (p:p5,img:p5.Image)=>{

    handModel = await ml5.handPose({maxHands:1,});

    vi =p.createCapture(p.VIDEO)
    vi.size(img.width,img.height)
    vi.hide()
    handModel.detectStart(vi,gotHands)
}






export {hands as global_hand_p5}
export {vi as global_Video_p5}
export { gImg_p5 as global_Img_p5 };
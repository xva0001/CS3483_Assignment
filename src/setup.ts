import p5 from "p5";

import img from "./assets/testing.jpg"


let gImg_p5 : p5.Image
export const fnSetup = async (p:p5)=>{
    
    const tgimg = await p.loadImage(img)
    gImg_p5 = tgimg
    
    p.createCanvas(tgimg.width*2 ,tgimg.height)
    p.image(tgimg,0,0)  
}
export { gImg_p5 as global_Img_p5 };
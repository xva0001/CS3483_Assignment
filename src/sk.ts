import p5 from "p5";
import { fnDraw } from "./draw";
import { fnSetup } from "./setup";
new p5((p)=>{
    p.setup = async ()=> {
        await fnSetup(p)
    };
    p.draw =async ()=>{
        await fnDraw(p)
    }
})
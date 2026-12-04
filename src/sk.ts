import p5 from "p5";
import { fnDraw } from "./draw";
import { fnSetup } from "./setup";
import { EventKeyPressed } from "./EventHookByKey";
new p5((p)=>{
    p.setup = async ()=> {
        await fnSetup(p)
    };
    p.draw =async ()=>{
        await fnDraw(p)
    }
    p.keyPressed = ()=> {
        EventKeyPressed(p)
    }
})
// src/PoseEventHanlder.ts
import { EventHook } from "./EventHookByKey";
import { global_hand_p5, global_Img_p5, global_Video_p5 } from "./setup";

declare const ml5: any;

export class PoseEventHanlder extends EventHook {
    private poses: any[] = [];
    private connections: number[][] = [];
    private isInitialized = false;
    private minConfidence = 0.15;
    private boxPadding = 20;


    public async initBodyPose() {
        if (this.isInitialized || !global_Img_p5) return;
        this.isInitialized = true;

        const bodyPose = await ml5.bodyPose({ modelType: "MULTIPOSE_LIGHTNING" });
        this.connections = bodyPose.getSkeleton();
        bodyPose.detect(global_Img_p5, (results: any[]) => {
            this.poses = results || [];
        });
    }


    private isPointOnPerson(x: number, y: number, pose: any): boolean {
        if (pose.box) {
            return (
                x >= pose.box.xMin - this.boxPadding &&
                x <= pose.box.xMax + this.boxPadding &&
                y >= pose.box.yMin - this.boxPadding &&
                y <= pose.box.yMax + this.boxPadding
            );
        }


        let minX = Infinity, maxX = -Infinity;
        let minY = Infinity, maxY = -Infinity;
        for (const kp of pose.keypoints) {
            if (kp.confidence > this.minConfidence) {
                if (kp.x < minX) minX = kp.x;
                if (kp.x > maxX) maxX = kp.x;
                if (kp.y < minY) minY = kp.y;
                if (kp.y > maxY) maxY = kp.y;
            }
        }
        return (
            x >= minX - this.boxPadding &&
            x <= maxX + this.boxPadding &&
            y >= minY - this.boxPadding &&
            y <= maxY + this.boxPadding
        );
    }

    onRunHook() {
        const p = this.p5Obj;
        if (!global_Img_p5 || !global_Video_p5) return;

        if (!global_hand_p5 || global_hand_p5.length === 0) return;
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

        p.push();
        p.resetMatrix();

        for (const pose of this.poses) {
            if (!this.isPointOnPerson(imgX, imgY, pose)) continue;


            p.stroke(0, 255, 0);
            p.strokeWeight(3);
            for (const [indexA, indexB] of this.connections) {
                const kpA = pose.keypoints[indexA];
                const kpB = pose.keypoints[indexB];
                if (kpA && kpB && kpA.confidence > this.minConfidence && kpB.confidence > this.minConfidence) {
                    p.line(kpA.x, kpA.y, kpB.x, kpB.y);
                }
            }


            p.fill(255, 255, 0);
            p.noStroke();
            for (const kp of pose.keypoints) {
                if (kp.confidence > this.minConfidence) {
                    p.circle(kp.x, kp.y, 8);
                }
            }
        }


        p.fill(255, 0, 0);
        p.noStroke();
        p.circle(imgX, imgY, 8);

        p.pop();
    }
}
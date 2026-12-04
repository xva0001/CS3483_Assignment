// src/type/ml5.d.ts

interface HandPoseOptions {
    maxHands?: number;
    flipped?: boolean;
    runtime?: "mediapipe" | "tfjs";
    modelType?: "lite" | "full";
    detectorModelUrl?: string;
    landmarkModelUrl?: string;
    solutionPath?: string;
}

type HandPoseCallback = (
    handPose: any, 
    error: Error | null
) => void;

// 定义 ml5 对象的类型
interface ML5Global {
    handPose(options?: HandPoseOptions, callback?: HandPoseCallback): any;
    [key: string]: any; // 允许调用其他 ml5 方法，比如 ml5.imageClassifier()
}

// 声明全局变量 ml5
declare const ml5: ML5Global;
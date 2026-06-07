import React, { useEffect, useRef, useState } from "react";
import { FilesetResolver, HandLandmarker } from "@mediapipe/tasks-vision";
import { GestureState, DroppedPin } from "../types";
import { Camera, RefreshCw, AlertCircle, Sparkles } from "lucide-react";

interface HandTrackerProps {
  onGestureChange: (gesture: GestureState) => void;
  onHandMove: (x: number, y: number) => void;
  currentGlobeCoords: { lat: number; lng: number } | null;
  onStarRequested: () => void;
  hasWebcamPermission: boolean;
  onWebcamPermissionChange: (hasPermission: boolean) => void;
}

export const HandTracker: React.FC<HandTrackerProps> = ({
  onGestureChange,
  onHandMove,
  currentGlobeCoords,
  onStarRequested,
  hasWebcamPermission,
  onWebcamPermissionChange
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [stabilizedGesture, setStabilizedGesture] = useState<GestureState>("NO_HAND");
  const [modelReady, setModelReady] = useState<boolean>(false);
  
  // Hand landmark detection instances
  const handLandmarkerRef = useRef<HandLandmarker | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const webcamStreamRef = useRef<MediaStream | null>(null);

  // Gesture averaging
  const lastStateRef = useRef<GestureState>("NO_HAND");
  const consecutiveGestureCount = useRef<number>(0);
  const lastStarTime = useRef<number>(0);

  // Synchronized prop refs to avoid scale/stale closures in predictWebcamLoop
  const onGestureChangeRef = useRef(onGestureChange);
  const onHandMoveRef = useRef(onHandMove);
  const currentGlobeCoordsRef = useRef(currentGlobeCoords);
  const onStarRequestedRef = useRef(onStarRequested);

  useEffect(() => {
    onGestureChangeRef.current = onGestureChange;
  }, [onGestureChange]);

  useEffect(() => {
    onHandMoveRef.current = onHandMove;
  }, [onHandMove]);

  useEffect(() => {
    currentGlobeCoordsRef.current = currentGlobeCoords;
  }, [currentGlobeCoords]);

  useEffect(() => {
    onStarRequestedRef.current = onStarRequested;
  }, [onStarRequested]);

  // Initialize MediaPipe model
  const initLandmarker = async () => {
    try {
      setLoading(true);
      setErrorMsg(null);

      // Loading FilesetResolver dynamically from jsdelivr UMD / WASM bundle
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm"
      );

      const landmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        numHands: 1
      });

      handLandmarkerRef.current = landmarker;
      setModelReady(true);
      setLoading(false);
    } catch (err: any) {
      console.error("Failed to load MediaPipe Hand tracker:", err);
      setErrorMsg("Failed to boot neural vision tracker. Please verify internet connection.");
      setLoading(false);
    }
  };

  // Launch Webcam Feed
  const startWebcam = async () => {
    if (!modelReady && !handLandmarkerRef.current) {
      await initLandmarker();
    }

    try {
      setErrorMsg(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, frameRate: { ideal: 30 } },
        audio: false
      });

      webcamStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.addEventListener("loadeddata", predictWebcamLoop);
      }
      onWebcamPermissionChange(true);
    } catch (err: any) {
      console.warn("Camera request declined/unsupported:", err);
      setErrorMsg("Camera access denied or unlinked. Mouse controls fully active.");
      onWebcamPermissionChange(false);
    }
  };

  const stopWebcam = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (webcamStreamRef.current) {
      webcamStreamRef.current.getTracks().forEach(track => track.stop());
      webcamStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    onWebcamPermissionChange(false);
    onGestureChange("NO_HAND");
    setStabilizedGesture("NO_HAND");
  };

  useEffect(() => {
    // Proactively initialize compiler structures
    initLandmarker();

    return () => {
      stopWebcam();
    };
  }, []);

  // Classify gestural posture based on landmarks
  const classifyLandmarks = (landmarks: any[]): GestureState => {
    if (!landmarks || landmarks.length === 0) return "NO_HAND";

    // 21 skeletal points coordinates (0 to 1 scaling inside frame)
    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];
    const indexPip = landmarks[6];
    const indexMcp = landmarks[5];
    const middleTip = landmarks[12];
    const middlePip = landmarks[10];
    const ringTip = landmarks[16];
    const ringPip = landmarks[14];
    const pinkyTip = landmarks[20];
    const pinkyPip = landmarks[18];

    // standard vertical check: finger is extended if tip is higher than pip
    const indexExt = indexTip.y < indexPip.y;
    const middleExt = middleTip.y < middlePip.y;
    const ringExt = ringTip.y < ringPip.y;
    const pinkyExt = pinkyTip.y < pinkyPip.y;

    // Count standard vertical extensions
    let extCount = 0;
    if (indexExt) extCount++;
    if (middleExt) extCount++;
    if (ringExt) extCount++;
    if (pinkyExt) extCount++;

    // 1. PINCH OK SIGN check
    // Pinch represents standard distance between thumb and index finger
    const pinchDist = Math.hypot(thumbTip.x - indexTip.x, thumbTip.y - indexTip.y);
    const isPinch = pinchDist < 0.048;

    // Strict OK: pinched index/thumb while others are extended
    if (isPinch && middleExt && ringExt) {
      // Trigger gold star requests
      const now = Date.now();
      if (now - lastStarTime.current > 1800) {
        onStarRequestedRef.current();
        lastStarTime.current = now;
      }
      return "PAUSED"; // We will map it to drop star but return paused base control
    }

    // 2. FIST: All fingers folded below MCP joint coordinates
    const isFist = !indexExt && !middleExt && !ringExt && !pinkyExt;
    if (isFist) {
      return "AUTO_ROTATING"; // releasing controls to auto rotate
    }

    // 3. INDEX ONLY (ONE FINGER) POINT
    const isPointing = indexExt && !middleExt && !ringExt && !pinkyExt;
    if (isPointing) {
      return "INSPECT";
    }

    // 4. OPEN PALM STEERING: 3 or 4 fingers extended
    if (extCount >= 3) {
      return "STEERING";
    }

    return "STEERING"; // default to neutral manual manipulation
  };

  // Predict frame loop
  let lastVideoTime = -1;
  const predictWebcamLoop = async () => {
    if (!videoRef.current || !canvasRef.current || !handLandmarkerRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (video.currentTime !== lastVideoTime) {
      lastVideoTime = video.currentTime;

      // Predict landmarker from active HTMLVideoElement frame
      const results = handLandmarkerRef.current.detectForVideo(video, Date.now());
      
      // Reset canvas context
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Fill base dark styling mask to make it B/W high-definition
        ctx.fillStyle = "rgba(10, 10, 10, 0.4)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (results.landmarks && results.landmarks.length > 0) {
          const landmarks = results.landmarks[0];
          
          // Classify posture
          const rawGesture = classifyLandmarks(landmarks);

          // Normalize pointer tracking (flip X axis for mirror alignment)
          const wrist = landmarks[0];
          const trackX = 1 - wrist.x; 
          const trackY = wrist.y;
          onHandMoveRef.current(trackX, trackY);

          // Buffer stabilization
          let finalGesture = rawGesture;

          if (finalGesture === lastStateRef.current) {
            consecutiveGestureCount.current++;
            if (consecutiveGestureCount.current > 3 && finalGesture !== stabilizedGesture) {
              setStabilizedGesture(finalGesture);
              onGestureChangeRef.current(finalGesture);
            }
          } else {
            lastStateRef.current = finalGesture;
            consecutiveGestureCount.current = 0;
          }

          // Draw targeting reticle lines (High contrast sci-fi skeleton overlay)
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = "#4ade80"; // Bright green
          ctx.fillStyle = "#ffffff";

          // Draw joint nodes
          landmarks.forEach((pt) => {
            const cx = pt.x * canvas.width;
            const cy = pt.y * canvas.height;
            ctx.beginPath();
            ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
            ctx.fill();
          });

          // Draw skeletal links
          const connections = [
            [0, 1], [1, 2], [2, 3], [3, 4], // thumb
            [0, 5], [5, 6], [6, 7], [7, 8], // index
            [9, 10], [10, 11], [11, 12],     // middle
            [13, 14], [14, 15], [15, 16],   // ring
            [0, 17], [17, 18], [18, 19], [19, 20], // pinky
            [5, 9], [9, 13], [13, 17] // palm base links
          ];

          connections.forEach(([sIdx, eIdx]) => {
            const startPt = landmarks[sIdx];
            const endPt = landmarks[eIdx];

            ctx.beginPath();
            ctx.moveTo(startPt.x * canvas.width, startPt.y * canvas.height);
            ctx.lineTo(endPt.x * canvas.width, endPt.y * canvas.height);
            ctx.stroke();
          });

        } else {
          // No hand within frame
          setStabilizedGesture("NO_HAND");
          onGestureChangeRef.current("NO_HAND");
        }
      }
    }

    animationFrameRef.current = requestAnimationFrame(predictWebcamLoop);
  };

  // Middle finger extension check
  const middleExtCheck = (pts: any[]): boolean => {
    return pts[12].y < pts[10].y;
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 flex flex-col gap-3 text-white max-w-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-emerald-400" />
          <h3 className="font-sans font-medium text-sm leading-tight text-neutral-100">AI Neural Controller</h3>
        </div>
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${hasWebcamPermission ? "bg-emerald-400 animate-pulse" : "bg-neutral-600"}`} />
          <span className="font-mono text-[10px] uppercase text-neutral-400">
            {hasWebcamPermission ? "ACTIVE" : "STANDBY"}
          </span>
        </div>
      </div>

      {/* Webcam Render Screen overlayed with black-and-white canvas skeleton */}
      <div className="relative w-[180px] h-[135px] border border-neutral-800 rounded-lg overflow-hidden bg-neutral-950 mx-auto group">
        <video 
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="absolute w-full h-full object-cover scale-x-[-1] filter grayscale opacity-25"
        />
        <canvas 
          ref={canvasRef}
          width={180}
          height={135}
          className="absolute top-0 left-0 w-full h-full z-10 pointer-events-none scale-x-[-1]"
        />

        {/* Start button placeholder if offline */}
        {!hasWebcamPermission && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 z-20 bg-neutral-950/80 backdrop-blur-sm transition-opacity">
            <button 
              onClick={startWebcam}
              disabled={loading}
              className="bg-white text-black hover:bg-neutral-200 text-[10px] font-sans font-medium py-1 px-3 rounded-full flex items-center gap-1 transition-all pointer-events-auto"
            >
              {loading ? (
                <RefreshCw className="w-3 h-3 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-3 h-3 text-emerald-700" />
                  Calibrate Hand
                </>
              )}
            </button>
            <p className="font-sans text-[9px] text-neutral-400 italic">Enables gesture triggers</p>
          </div>
        )}
      </div>

      {/* Status descriptions */}
      {errorMsg ? (
        <div className="flex items-start gap-1.5 bg-neutral-950/50 p-2 rounded-md border border-neutral-800">
          <AlertCircle className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
          <p className="font-sans text-[10px] text-neutral-400 leading-normal">{errorMsg}</p>
        </div>
      ) : (
        <div className="font-mono text-[10px] text-neutral-400 text-center leading-relaxed">
          {hasWebcamPermission ? (
            <div className="space-y-1">
              <div>
                STATE: <span className="text-emerald-400 font-bold">{stabilizedGesture}</span>
              </div>
              {stabilizedGesture === "PAUSED" && (
                <div className="text-amber-400 text-[10px] animate-pulse">✓ Toggled Star for Current City!</div>
              )}
            </div>
          ) : (
            <span className="text-neutral-500">Hand landmark pipeline loaded.</span>
          )}
        </div>
      )}

      {hasWebcamPermission && (
        <button
          onClick={stopWebcam}
          className="text-center font-sans text-[10px] text-neutral-400 hover:text-white transition-colors"
        >
          Disconnect Stream
        </button>
      )}
    </div>
  );
};

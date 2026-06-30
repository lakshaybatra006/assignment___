"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Vapi from "@vapi-ai/web";
import VoiceOrb from "@/components/VoiceOrb";

// Secure Client-Side Engine Instantiation Wrapper
const createVapiInstance = () => {
  if (typeof window === "undefined") return null;
  
  let publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY || "";
  
  if (!publicKey || publicKey === "" || publicKey === "0949dc88-e27b-4ae3-8a77-80965c69df5c") {
    publicKey = "0949dc88-e27b-4ae3-8a77-80965c69df5c"; 
  }
  
  console.log("Initializing Vapi engine with secure client wrapper...");
  return new Vapi(publicKey);
};
const vapiInstance = createVapiInstance();

function InterviewContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const role = searchParams.get("role") || "Full Stack Engineer";
  const experience = searchParams.get("experience") || "Junior (0-2 years)";
  const interviewType = searchParams.get("type") || "Behavioral";

  const [isSessionActive, setIsSessionActive] = useState(false);
  const [error, setError] = useState("");

  const ASSISTANT_ID = "78d78b17-ac14-427e-a03d-e24a7f2bb159";

  useEffect(() => {
    if (!vapiInstance) return;

    const onCallStart = () => {
      setIsSessionActive(true);
      setError("");
    };
    
    const onCallEnd = () => {
      setIsSessionActive(false);
    };

    const onEngineError = (err: any) => {
      console.warn("⚠️ Vapi Engine Handshake Ping:", err);
      
      // Filter out empty/blank system event loops
      if (!err || Object.keys(err).length === 0) {
        return; 
      }

      console.error("Vapi Engine Core Broadcasted Error:", err);
      setError("Voice channel server rejected connection string parameters or keys.");
      setIsSessionActive(false);
    };

    vapiInstance.on("call-start", onCallStart);
    vapiInstance.on("call-end", onCallEnd);
    vapiInstance.on("error", onEngineError);

    return () => {
      vapiInstance.off("call-start", onCallStart);
      vapiInstance.off("call-end", onCallEnd);
      vapiInstance.off("error", onEngineError);
    };
  }, []);

  const handleToggleSession = async () => {
    if (!vapiInstance) return;

    if (isSessionActive) {
      try {
        vapiInstance.stop();
      } catch (e) {
        console.error(e);
      }
      router.push("/dashboard");
      return;
    }

    setError("");

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        await navigator.mediaDevices.getUserMedia({ audio: true });
      }

      console.log("Attempting call connection initiation targeting:", ASSISTANT_ID);

      // 🎯 THE ULTIMATE SDK FIX: Pass ASSISTANT_ID as string, overrides as object
      await vapiInstance.start(ASSISTANT_ID, {
        variableValues: {
          candidate_role: role,
          experience_level: experience,
          interview_type: interviewType
        }
      } as any);

    } catch (err: any) {
      console.error("SDK Execution Failure:", err);
      setError("Microphone permission denied or server validation rejection.");
    }
  };

  return (
    <div className="max-w-md w-full bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-2xl text-center space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Live Voice Interview Room</h1>
        <p className="text-gray-400 mt-2 text-xs uppercase font-semibold tracking-wider">
          {interviewType} Session • {role}
        </p>
      </div>

      {error && (
        <div className="bg-red-950/50 border border-red-500 text-red-200 text-sm p-3 rounded-lg font-medium">
          {error}
        </div>
      )}

      <VoiceOrb isActive={isSessionActive} />

      <div className="pt-4">
        <button
          onClick={handleToggleSession}
          className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-200 cursor-pointer ${
            isSessionActive 
              ? "bg-red-600 hover:bg-red-700 shadow-lg shadow-red-900/30 text-white" 
              : "bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-900/30 text-white"
          }`}
        >
          {isSessionActive ? "Finish & Save Interview" : "Begin Interactive Discussion"}
        </button>
      </div>
    </div>
  );
}

export default function InterviewPage() {
  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
      <Suspense fallback={<div className="text-gray-400">Loading audio workspace parameters...</div>}>
        <InterviewContent />
      </Suspense>
    </main>
  );
}
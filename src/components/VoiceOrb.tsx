// src/components/VoiceOrb.tsx
"use client";

interface VoiceOrbProps {
  isActive: boolean;
}

export default function VoiceOrb({ isActive }: VoiceOrbProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className={`relative w-40 h-40 rounded-full flex items-center justify-center transition-all duration-500 ${
        isActive ? 'bg-gradient-to-r from-emerald-500 to-teal-500 scale-110 shadow-2xl shadow-emerald-500/50' : 'bg-gray-700'
      }`}>
        {isActive && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        )}
        <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
        </svg>
      </div>
      <p className="text-lg font-medium text-gray-300">
        {isActive ? "The AI is actively listening... Speak naturally." : "Microphone Idle"}
      </p>
    </div>
  );
}

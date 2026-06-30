"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SetupPage() {
  const router = useRouter();
  const [role, setRole] = useState<string>("Full Stack Engineer");
  const [experience, setExperience] = useState<string>("Junior (0-2 years)");
  const [interviewType, setInterviewType] = useState<string>("Behavioral");
  const [loading, setLoading] = useState<boolean>(false);

  const handleStartInterview = async () => {
    setLoading(true);
    
    // In a full production flow, you can save these configuration settings to your database
    // via an API route here. For speed of execution in this 48h assignment, we pass them 
    // directly as URL search parameters to the live interview voice screen.
    const queryParams = new URLSearchParams({
      role,
      experience,
      type: interviewType,
    }).toString();

    router.push(`/interview?${queryParams}`);
  };

  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gray-800 rounded-2xl border border-gray-700 shadow-2xl p-8 space-y-8">
        
        {/* Header Block */}
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Configure Your Interview Session
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Select your preferences below. The AI interviewer will tailor its question strategy, depth, and persona dynamically to your choices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Target Job Role */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Target Job Role [cite: 14]
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all cursor-pointer"
            >
              <option>Full Stack Engineer</option>
              <option>Frontend Developer</option>
              <option>Backend Engineer</option>
              <option>Product Manager</option>
            </select>
          </div>

          {/* Experience Level */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
              Experience Level [cite: 14]
            </label>
            <select
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all cursor-pointer"
            >
              <option>Junior (0-2 years)</option>
              <option>Mid-Level (2-5 years)</option>
              <option>Senior (5+ years)</option>
            </select>
          </div>
        </div>

        {/* Interview Type Grid Selection */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
            Select Interview Type [cite: 15]
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Behavioral Card */}
            <div
              onClick={() => setInterviewType("Behavioral")}
              className={`p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                interviewType === "Behavioral"
                  ? "border-emerald-500 bg-emerald-950/20 shadow-lg shadow-emerald-950/40"
                  : "border-gray-700 bg-gray-900 hover:border-gray-600"
              }`}
            >
              <div>
                <h3 className="font-bold text-white text-base">Behavioral [cite: 24]</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Evaluates communication skills, structural articulation using the STAR framework, and self-awareness[cite: 24].
                </p>
              </div>
              <span className={`text-xs font-medium mt-4 transition-colors ${interviewType === "Behavioral" ? "text-emerald-400" : "text-gray-500"}`}>
                {interviewType === "Behavioral" ? "● Selected Option" : "○ Click to Select"}
              </span>
            </div>

            {/* Technical Card */}
            <div
              onClick={() => setInterviewType("Technical")}
              className={`p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                interviewType === "Technical"
                  ? "border-emerald-500 bg-emerald-950/20 shadow-lg shadow-emerald-950/40"
                  : "border-gray-700 bg-gray-900 hover:border-gray-600"
              }`}
            >
              <div>
                <h3 className="font-bold text-white text-base">Technical [cite: 24]</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Tests underlying depth of knowledge, algorithmic problem-solving patterns, and runtime complexity tradeoffs[cite: 24].
                </p>
              </div>
              <span className={`text-xs font-medium mt-4 transition-colors ${interviewType === "Technical" ? "text-emerald-400" : "text-gray-500"}`}>
                {interviewType === "Technical" ? "● Selected Option" : "○ Click to Select"}
              </span>
            </div>

            {/* System Design Card */}
            <div
              onClick={() => setInterviewType("System Design")}
              className={`p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                interviewType === "System Design"
                  ? "border-emerald-500 bg-emerald-950/20 shadow-lg shadow-emerald-950/40"
                  : "border-gray-700 bg-gray-900 hover:border-gray-600"
              }`}
            >
              <div>
                <h3 className="font-bold text-white text-base">System Design [cite: 24]</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Examines structural architecture thinking, systemic constraints, distributed components, and horizontal scaling metrics[cite: 24].
                </p>
              </div>
              <span className={`text-xs font-medium mt-4 transition-colors ${interviewType === "System Design" ? "text-emerald-400" : "text-gray-500"}`}>
                {interviewType === "System Design" ? "● Selected Option" : "○ Click to Select"}
              </span>
            </div>

            {/* HR / Culture Fit Card */}
            <div
              onClick={() => setInterviewType("HR/Culture Fit")}
              className={`p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                interviewType === "HR/Culture Fit"
                  ? "border-emerald-500 bg-emerald-950/20 shadow-lg shadow-emerald-950/40"
                  : "border-gray-700 bg-gray-900 hover:border-gray-600"
              }`}
            >
              <div>
                <h3 className="font-bold text-white text-base">HR / Culture Fit [cite: 24]</h3>
                <p className="text-xs text-gray-400 mt-1">
                  Tests professional core motivation, standard company cultural values, alignment, and situational workplace judgment[cite: 24].
                </p>
              </div>
              <span className={`text-xs font-medium mt-4 transition-colors ${interviewType === "HR/Culture Fit" ? "text-emerald-400" : "text-gray-500"}`}>
                {interviewType === "HR/Culture Fit" ? "● Selected Option" : "○ Click to Select"}
              </span>
            </div>

          </div>
        </div>

        {/* Trigger Button Control */}
        <div className="pt-4">
          <button
            onClick={handleStartInterview}
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 shadow-xl shadow-emerald-900/20 disabled:opacity-50 text-center text-lg"
          >
            {loading ? "Constructing Voice Environment..." : "Enter Voice Interview Room"}
          </button>
        </div>

      </div>
    </main>
  );
}
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface FeedbackReport {
  id: number;
  role: string;
  interview_type: string;
  score: number;
  transcript: string;
  structured_feedback: {
    strongPoints: string[];
    weakPoints: string[];
    recommendation: string;
  };
  created_at: string;
}

export default function DashboardPage() {
  const [reports, setReports] = useState<FeedbackReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReports() {
      try {
        const res = await fetch("/api/reports");
        if (res.ok) {
          const data = await res.json();
          setReports(data.reports || []);
        }
      } catch (err) {
        console.error("Failed to read dashboard history reports:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchReports();
  }, []);

  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Header Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Performance History</h1>
            <p className="text-sm text-gray-400 mt-1">Review AI evaluation scores and targeted skill gap metrics.</p>
          </div>
          <Link
            href="/setup"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-3 rounded-xl transition shadow-lg shadow-emerald-950/40 text-sm"
          >
            + Launch New Interview
          </Link>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-12">Compiling platform analytics...</div>
        ) : reports.length === 0 ? (
          /* Empty State UX */
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-12 text-center max-w-md mx-auto space-y-4">
            <div className="text-gray-500 text-4xl">📊</div>
            <h3 className="text-lg font-bold text-white">No interviews found</h3>
            <p className="text-sm text-gray-400">You haven't completed any voice sessions yet. Complete your first practice loop to see feedback details.</p>
          </div>
        ) : (
          /* Active Reports Workspace Mapping */
          <div className="grid grid-cols-1 gap-6">
            {reports.map((report) => (
              <div key={report.id} className="bg-gray-800 border border-gray-700 rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 shadow-xl">
                
                {/* Score Column */}
                <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-gray-700/60 pb-6 lg:pb-0 lg:pr-6 text-center lg:text-left">
                  <div>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                      {report.interview_type}
                    </span>
                    <h2 className="text-xl font-bold text-white mt-3">{report.role}</h2>
                    <p className="text-xs text-gray-500 mt-1">Date: {new Date(report.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="mt-6 lg:mt-0">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Composite Score</p>
                    <p className="text-5xl font-black text-emerald-400 mt-1">{report.score}<span className="text-sm text-gray-500 font-normal">/100</span></p>
                  </div>
                </div>

                {/* Structured Breakdown Feedback Analysis */}
                <div className="lg:col-span-2 space-y-4">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">Strong Technical Alignments</h4>
                    <ul className="list-disc pl-5 text-sm text-gray-300 space-y-1">
                      {report.structured_feedback.strongPoints.map((pt, idx) => <li key={idx}>{pt}</li>)}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">Identified Strategic Vulnerabilities</h4>
                    <ul className="list-disc pl-5 text-sm text-gray-300 space-y-1">
                      {report.structured_feedback.weakPoints.map((pt, idx) => <li key={idx}>{pt}</li>)}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-gray-700/40">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-1">Recommended Adjustments</h4>
                    <p className="text-sm text-gray-300 italic">"{report.structured_feedback.recommendation}"</p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
"use client";

import { useState, useEffect, useCallback } from "react";
import { ResultCard } from "@/lib/components/ResultCard";
import { getRandomTrack, recentTracksKey } from "@/lib/data";
import { copyToClipboard } from "@/lib/utils";

export default function Home() {
  const [status, setStatus] = useState<"idle" | "listening" | "identifying" | "result">("idle");
  const [result, setResult] = useState<{ title: string; artist: string } | null>(null);
  const [recentTracks, setRecentTracks] = useState<{ title: string; artist: string; time: string }[]>([]);
  const [copyFeedback, setCopyFeedback] = useState(false);

  // Load recent tracks from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(recentTracksKey);
    if (stored) {
      try {
        setRecentTracks(JSON.parse(stored));
      } catch {}
    }
  }, []);

  const saveRecent = useCallback((track: { title: string; artist: string }) => {
    const newEntry = { ...track, time: new Date().toLocaleTimeString() };
    const updated = [newEntry, ...recentTracks].slice(0, 10);
    setRecentTracks(updated);
    localStorage.setItem(recentTracksKey, JSON.stringify(updated));
  }, [recentTracks]);

  const handleIdentify = useCallback(async () => {
    setStatus("listening");
    // Simulate listening for 2 seconds
    await new Promise((r) => setTimeout(r, 2000));
    setStatus("identifying");
    // Simulate identification 1-3 seconds
    await new Promise((r) => setTimeout(r, 1000 + Math.random() * 2000));
    const track = getRandomTrack();
    setResult(track);
    setStatus("result");
    saveRecent(track);
  }, [saveRecent]);

  const handleReset = useCallback(() => {
    setStatus("idle");
    setResult(null);
  }, []);

  const handleCopy = useCallback(async () => {
    if (!result) return;
    const text = `${result.title} — ${result.artist}`;
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 1500);
    }
  }, [result]);

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col items-center p-4 sm:p-8">
      {/* Tight header */}
      <header className="w-full max-w-lg text-center mb-8">
        <div className="flex justify-center items-center gap-3">
          <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3C7.58 3 4 6.58 4 11v.5c0 .28.22.5.5.5h1c.28 0 .5-.22.5-.5V11c0-3.31 2.69-6 6-6s6 2.69 6 6v.5c0 .28.22.5.5.5h1c.28 0 .5-.22.5-.5V11c0-4.42-3.58-8-8-8zM12 13c-1.1 0-2 .9-2 2v3c0 1.1.9 2 2 2s2-.9 2-2v-3c0-1.1-.9-2-2-2z"/>
          </svg>
          <h1 className="text-2xl font-semibold tracking-tight">LocalEar</h1>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          On-device music identification — no internet needed. Point your phone at a speaker and get the track name instantly.
        </p>
      </header>

      {/* Working surface */}
      <section className="w-full max-w-lg space-y-6">
        {/* Input / Action area */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          {status === "idle" && (
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-4">Tap the button to start listening to nearby music.</p>
              <button
                onClick={handleIdentify}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 dark:focus:ring-offset-gray-950"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 10v2a7 7 0 01-14 0v-2" />
                </svg>
                Start Listening
              </button>
            </div>
          )}

          {(status === "listening" || status === "identifying") && (
            <div className="text-center">
              <div className="flex justify-center items-center gap-2 mb-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse animation-delay-200"></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse animation-delay-400"></div>
              </div>
              <p className="text-sm text-gray-500">
                {status === "listening" ? "Listening to audio..." : "Identifying track..."}
              </p>
            </div>
          )}

          {status === "result" && result && (
            <div className="text-center">
              <ResultCard title={result.title} artist={result.artist} />
              <div className="mt-4 flex justify-center gap-3">
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-colors"
                >
                  {copyFeedback ? (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Copied!
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Copy
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                  Identify Another
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Recent tracks */}
        {recentTracks.length > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm">
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
              Recent Identifications
            </h2>
            <ul className="space-y-2">
              {recentTracks.map((track, idx) => (
                <li key={idx} className="flex justify-between items-center text-sm">
                  <span className="font-medium">{track.title}</span>
                  <span className="text-gray-400 text-xs">{track.time}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </main>
  );
}
// works
// recheck this
// trying

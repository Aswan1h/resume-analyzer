'use client';
import { useState } from 'react';

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/analyze', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    setResult(data.result);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-zinc-800 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm font-bold">R</div>
          <span className="font-semibold text-white">ResumeAI</span>
        </div>
        <span className="text-xs text-zinc-500 bg-zinc-900 border border-zinc-800 px-3 py-1 rounded-full">Powered by Gemini AI</span>
      </nav>

      {/* Hero */}
      <div className="max-w-4xl mx-auto px-6 pt-20 pb-10 text-center">
        <div className="inline-block bg-indigo-950 border border-indigo-800 text-indigo-400 text-xs px-4 py-1.5 rounded-full mb-6">
          ✦ AI-Powered Resume Analysis
        </div>
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent leading-tight">
          Get Your Resume<br />Reviewed Instantly
        </h1>
        <p className="text-zinc-400 text-lg mb-12 max-w-xl mx-auto">
          Upload your resume and receive a detailed AI analysis with scores, strengths, weaknesses and actionable suggestions.
        </p>

        {/* Upload Card */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 mb-6 text-left max-w-2xl mx-auto">
          <p className="text-sm text-zinc-400 mb-3 font-medium">Upload Resume</p>

          <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-zinc-700 rounded-xl cursor-pointer hover:border-indigo-600 transition-all bg-zinc-950 hover:bg-zinc-900">
            <div className="text-center">
              <p className="text-3xl mb-2">📄</p>
              <p className="text-zinc-400 text-sm">
                {file ? file.name : 'Click to upload .pdf or .txt'}
              </p>
              <p className="text-zinc-600 text-xs mt-1">Supports PDF and TXT formats</p>
            </div>
            <input
              type="file"
              accept=".txt,.pdf"
              className="hidden"
              onChange={e => setFile(e.target.files?.[0] || null)}
            />
          </label>

          <button
            onClick={handleAnalyze}
            disabled={!file || loading}
            className="mt-5 w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all text-sm"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Analyzing your resume...
              </span>
            ) : 'Analyze Resume →'}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-left max-w-2xl mx-auto">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <h2 className="text-sm font-semibold text-zinc-300">Analysis Complete</h2>
            </div>
            <pre className="text-zinc-300 whitespace-pre-wrap text-sm leading-relaxed font-sans">{result}</pre>
          </div>
        )}
      </div>
    </main>
  );
}
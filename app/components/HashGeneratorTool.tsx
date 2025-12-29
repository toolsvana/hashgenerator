'use client';
import { useState } from 'react';

export default function HashGeneratorTool() {
  const [input, setInput] = useState('');
  const [hashes, setHashes] = useState({ md5: '', sha1: '', sha256: '' });

  const generateHashes = async () => {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);
    
    const sha1Hash = await crypto.subtle.digest('SHA-1', data);
    const sha256Hash = await crypto.subtle.digest('SHA-256', data);
    
    setHashes({
      md5: 'MD5 not available in browser (use SHA-256 instead)',
      sha1: Array.from(new Uint8Array(sha1Hash)).map(b => b.toString(16).padStart(2, '0')).join(''),
      sha256: Array.from(new Uint8Array(sha256Hash)).map(b => b.toString(16).padStart(2, '0')).join('')
    });
  };

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
  };

  return (
    <section className="glass-panel p-6 sm:p-10">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>Browser based
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Hash Generator</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">Generate SHA-1 and SHA-256 cryptographic hashes from text. Secure, fast, and completely private.</p>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">Enter text to hash</label>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type or paste your text here..." className="w-full rounded-xl border border-white/10 bg-slate-900/40 px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 min-h-[150px]"/>
        </div>
        <button onClick={generateHashes} disabled={!input} className="w-full rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-8 py-3 font-semibold uppercase tracking-wide text-white transition hover:opacity-90 disabled:opacity-50">
          Generate Hashes
        </button>
        {hashes.sha256 && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-medium text-slate-300">SHA-1</h3>
                <button onClick={() => copyHash(hashes.sha1)} className="rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-900/80">
                  Copy
                </button>
              </div>
              <p className="break-all font-mono text-sm text-cyan-400">{hashes.sha1}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-medium text-slate-300">SHA-256</h3>
                <button onClick={() => copyHash(hashes.sha256)} className="rounded-lg border border-white/10 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 transition hover:bg-slate-900/80">
                  Copy
                </button>
              </div>
              <p className="break-all font-mono text-sm text-cyan-400">{hashes.sha256}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

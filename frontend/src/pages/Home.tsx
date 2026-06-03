import { Link } from 'react-router-dom';
import { Play, Zap, ArrowDownUp, ShieldCheck, History } from 'lucide-react';
import { getHistory, TestResult } from '../utils/testHistory.js';
import { useEffect, useState } from 'react';

export default function Home() {
  const [lastRuns, setLastRuns] = useState<TestResult[]>([]);

  useEffect(() => {
    // Show up to the last 3 test runs
    const history = getHistory();
    setLastRuns(history.slice(0, 3));
  }, []);

  return (
    <div className="space-y-16 py-4">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-semibold tracking-wider uppercase">
            <Zap className="w-3.5 h-3.5" />
            <span>High Precision Testing</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display leading-[1.1] text-slate-900 dark:text-white">
            How fast is your <br />
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              internet connection?
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl font-normal leading-relaxed">
            Diagnose your latency, download speed, upload speed, and connection jitter instantly. Clean, ad-free, and designed with high-fidelity visualization charts.
          </p>

          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
            <Link
              to="/test"
              className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold px-8 py-4 rounded-2xl shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Start Speed Test</span>
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center justify-center border border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-semibold px-8 py-4 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors"
            >
              Learn How It Works
            </Link>
          </div>
        </div>

        {/* Hero Speedometer Illustration */}
        <div className="lg:col-span-5 flex justify-center relative select-none">
          {/* Glowing gradient backdrops */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-full blur-[80px] opacity-25 dark:opacity-20 animate-pulse-slow"></div>

          {/* Futuristic Speedometer SVG Wireframe */}
          <div className="relative w-full max-w-[320px] md:max-w-[360px] glass-panel p-8 rounded-full border border-white/20 dark:border-slate-800/50 shadow-2xl animate-pulse-slow">
            <svg viewBox="0 0 200 200" className="w-full h-auto overflow-visible">
              {/* Outer circle */}
              <circle
                cx="100"
                cy="100"
                r="80"
                className="stroke-slate-200 dark:stroke-slate-800 fill-none"
                strokeWidth="4"
              />
              {/* Colorful inner speed arc */}
              <path
                d="M 40 160 A 70 70 0 1 1 160 160"
                className="stroke-indigo-500/60 dark:stroke-indigo-400/40 fill-none"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="300"
                strokeDashoffset="120"
              />
              {/* Needle pointing to high speed */}
              <line
                x1="100"
                y1="100"
                x2="150"
                y2="70"
                className="stroke-pink-500 fill-none"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* Center cap */}
              <circle cx="100" cy="100" r="8" className="fill-indigo-600 dark:fill-white" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-12 text-center">
              <span className="text-3xl font-extrabold font-display bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent leading-none">
                185.3
              </span>
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase mt-1">
                Mbps DL
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <div className="glass-panel p-6 rounded-2xl space-y-4 hover:border-slate-300 dark:hover:border-slate-800 transition-colors">
          <div className="p-3 bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 w-fit rounded-xl">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold font-display">Latency & Jitter</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Measures your network delay variance (jitter) and round-trip delay (ping) to evaluate connection stability for gaming and VoIP call quality.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl space-y-4 hover:border-slate-300 dark:hover:border-slate-800 transition-colors">
          <div className="p-3 bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 w-fit rounded-xl">
            <ArrowDownUp className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold font-display">Download & Upload</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Streams and ingests chunks of uncached data dynamically to measure real-time connection capacity in megabits per second (Mbps).
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl space-y-4 hover:border-slate-300 dark:hover:border-slate-800 transition-colors">
          <div className="p-3 bg-pink-500/10 dark:bg-pink-500/20 text-pink-600 dark:text-pink-400 w-fit rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold font-display">Local History & Privacy</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            All test logs and network statistics are retained in your browser via local storage, preserving your privacy with zero external tracking databases.
          </p>
        </div>
      </section>

      {/* Latest History Preview */}
      {lastRuns.length > 0 && (
        <section className="space-y-6 pt-6 text-left">
          <div className="flex items-center space-x-2.5">
            <History className="w-5 h-5 text-slate-500" />
            <h2 className="text-xl font-bold font-display">Recent Diagnostics</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {lastRuns.map((run) => (
              <Link
                key={run.id}
                to="/history"
                className="glass-panel glass-panel-hover p-5 rounded-2xl flex flex-col justify-between border border-slate-200 dark:border-slate-800/80"
              >
                <div>
                  <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    {new Date(run.timestamp).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: 'numeric',
                      minute: '2-digit'
                    })}
                  </span>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div>
                      <div className="text-xs text-slate-400">Download</div>
                      <div className="text-lg font-bold text-emerald-500">{run.downloadSpeed.toFixed(1)} <span className="text-[10px] text-slate-400">Mbps</span></div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Upload</div>
                      <div className="text-lg font-bold text-blue-500">{run.uploadSpeed.toFixed(1)} <span className="text-[10px] text-slate-400">Mbps</span></div>
                    </div>
                  </div>
                </div>
                <div className="border-t border-slate-200/50 dark:border-slate-800/50 mt-4 pt-2.5 flex justify-between text-xs text-slate-500">
                  <span>Ping: <span className="font-semibold">{run.ping} ms</span></span>
                  <span>Jitter: <span className="font-semibold">{run.jitter} ms</span></span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

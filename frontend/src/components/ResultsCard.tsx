import { ArrowDown, ArrowUp, Zap, Activity } from 'lucide-react';
import AnimatedNumber from './AnimatedNumber.js';

interface ResultsCardProps {
  download: number;
  upload: number;
  ping: number;
  jitter: number;
  duration?: number;
  timestamp?: number;
  animate?: boolean;
}

export default function ResultsCard({
  download,
  upload,
  ping,
  jitter,
  duration,
  timestamp,
  animate = true
}: ResultsCardProps) {
  const formattedDate = timestamp 
    ? new Date(timestamp).toLocaleString(undefined, { 
        dateStyle: 'medium', 
        timeStyle: 'short' 
      })
    : '';

  return (
    <div className="w-full space-y-6">
      {/* Primary Speed metrics (Download & Upload) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Download Card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden border border-emerald-500/10 dark:border-emerald-500/5 group hover:border-emerald-500/30 transition-all duration-300">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] dark:opacity-[0.05] group-hover:scale-110 transition-transform duration-300 pointer-events-none">
            <ArrowDown className="w-32 h-32 text-emerald-500" />
          </div>
          
          <div className="flex items-center space-x-2.5 text-slate-500 dark:text-slate-400 mb-4">
            <div className="p-2 bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-lg">
              <ArrowDown className="w-5 h-5" />
            </div>
            <span className="font-semibold text-xs tracking-wider uppercase">Download Speed</span>
          </div>

          <div className="flex items-baseline mt-2">
            <span className="text-4xl md:text-5xl font-extrabold tracking-tight font-display text-emerald-500 glow-download">
              {animate ? <AnimatedNumber value={download} decimals={1} /> : download.toFixed(1)}
            </span>
            <span className="text-base font-semibold text-slate-500 dark:text-slate-400 ml-2">
              Mbps
            </span>
          </div>
        </div>

        {/* Upload Card */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden border border-blue-500/10 dark:border-blue-500/5 group hover:border-blue-500/30 transition-all duration-300">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] dark:opacity-[0.05] group-hover:scale-110 transition-transform duration-300 pointer-events-none">
            <ArrowUp className="w-32 h-32 text-blue-500" />
          </div>

          <div className="flex items-center space-x-2.5 text-slate-500 dark:text-slate-400 mb-4">
            <div className="p-2 bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-lg">
              <ArrowUp className="w-5 h-5" />
            </div>
            <span className="font-semibold text-xs tracking-wider uppercase">Upload Speed</span>
          </div>

          <div className="flex items-baseline mt-2">
            <span className="text-4xl md:text-5xl font-extrabold tracking-tight font-display text-blue-500 glow-upload">
              {animate ? <AnimatedNumber value={upload} decimals={1} /> : upload.toFixed(1)}
            </span>
            <span className="text-base font-semibold text-slate-500 dark:text-slate-400 ml-2">
              Mbps
            </span>
          </div>
        </div>
      </div>

      {/* Latency & Secondary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Ping Card */}
        <div className="glass-panel p-4 rounded-xl border border-amber-500/10 dark:border-amber-500/5 hover:border-amber-500/20 transition-all duration-200">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 mb-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold uppercase tracking-wider">Ping</span>
          </div>
          <div className="flex items-baseline">
            <span className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
              {animate ? <AnimatedNumber value={ping} decimals={0} /> : Math.round(ping)}
            </span>
            <span className="text-xs text-slate-400 ml-1">ms</span>
          </div>
        </div>

        {/* Jitter Card */}
        <div className="glass-panel p-4 rounded-xl border border-pink-500/10 dark:border-pink-500/5 hover:border-pink-500/20 transition-all duration-200">
          <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 mb-2">
            <Activity className="w-4 h-4 text-pink-500" />
            <span className="text-xs font-semibold uppercase tracking-wider">Jitter</span>
          </div>
          <div className="flex items-baseline">
            <span className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
              {animate ? <AnimatedNumber value={jitter} decimals={1} /> : jitter.toFixed(1)}
            </span>
            <span className="text-xs text-slate-400 ml-1">ms</span>
          </div>
        </div>

        {/* Test Duration Card */}
        {duration !== undefined && (
          <div className="glass-panel p-4 rounded-xl border border-slate-500/10 hover:border-slate-500/20 transition-all duration-200">
            <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Duration</span>
            </div>
            <div className="flex items-baseline">
              <span className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
                {duration}
              </span>
              <span className="text-xs text-slate-400 ml-1">sec</span>
            </div>
          </div>
        )}

        {/* Test Date Card */}
        {formattedDate && (
          <div className="glass-panel p-4 rounded-xl border border-slate-500/10 col-span-2 lg:col-span-1 flex flex-col justify-center">
            <div className="text-[10px] uppercase font-semibold text-slate-400 dark:text-slate-500 tracking-wider">
              Test Completed
            </div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-300 mt-1 truncate">
              {formattedDate}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

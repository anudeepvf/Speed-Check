import { useEffect } from 'react';
import { useSpeedTest } from '../utils/speedTestEngine.js';
import Gauge from '../components/Gauge.js';
import ResultsCard from '../components/ResultsCard.js';
import NetworkInfo from '../components/NetworkInfo.js';
import { Play, Square, RotateCcw } from 'lucide-react';

export default function TestPage() {
  const { state, networkInfo, startTest, cancelTest, fetchNetworkInfo } = useSpeedTest();

  // Load client network info on page mount
  useEffect(() => {
    fetchNetworkInfo();
  }, [fetchNetworkInfo]);

  const getRunningSpeed = () => {
    if (state.stage === 'download') return state.downloadSpeed;
    if (state.stage === 'upload') return state.uploadSpeed;
    if (state.stage === 'completed') return state.downloadSpeed;
    return 0;
  };

  const getRunningProgress = () => {
    if (state.stage === 'download') return state.downloadProgress;
    if (state.stage === 'upload') return state.uploadProgress;
    return 0;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4">
      {/* Running Speed Test Card Panel */}
      <div className="glass-panel p-6 md:p-10 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-xl flex flex-col items-center justify-center relative overflow-hidden">
        {/* Subtle background glow when active */}
        {state.stage === 'download' && (
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        )}
        {state.stage === 'upload' && (
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        )}

        {state.stage === 'completed' ? (
          /* Speed Check Completed State - Display Results Cards & Diagnostics */
          <div className="w-full space-y-8 animate-fade-in text-left">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-5 space-y-4 md:space-y-0">
              <div>
                <h2 className="text-2xl font-bold font-display text-slate-800 dark:text-slate-100">
                  Speed Test Results
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Diagnostics run finished in {state.elapsedTime} seconds.
                </p>
              </div>
              <button
                onClick={startTest}
                className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold px-6 py-3 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-md shadow-indigo-500/10"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Test Again</span>
              </button>
            </div>

            {/* Metrics cards grid */}
            <ResultsCard
              download={state.downloadSpeed}
              upload={state.uploadSpeed}
              ping={state.ping}
              jitter={state.jitter}
              duration={state.elapsedTime}
              timestamp={Date.now()}
            />
          </div>
        ) : (
          /* Idle & Active Test States - Display Speedometer Gauge */
          <div className="space-y-8 flex flex-col items-center w-full">
            <Gauge
              speed={getRunningSpeed()}
              stage={state.stage}
              progress={getRunningProgress()}
            />

            {/* Test Stage Metrics (displays live latency parameters during tests) */}
            {(state.stage === 'download' || state.stage === 'upload') && (
              <div className="flex space-x-8 text-center bg-slate-100/50 dark:bg-slate-900/40 px-6 py-3 rounded-2xl border border-slate-200/20">
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Ping</div>
                  <div className="text-lg font-bold text-slate-700 dark:text-slate-200 font-display">{state.ping} <span className="text-xs font-normal text-slate-400">ms</span></div>
                </div>
                <div className="w-[1px] bg-slate-200 dark:bg-slate-800 self-stretch"></div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Jitter</div>
                  <div className="text-lg font-bold text-slate-700 dark:text-slate-200 font-display">{state.jitter} <span className="text-xs font-normal text-slate-400">ms</span></div>
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="pt-2">
              {state.stage === 'idle' && (
                <button
                  onClick={startTest}
                  className="inline-flex items-center space-x-2.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold px-10 py-4.5 rounded-2xl shadow-xl shadow-indigo-500/20 hover:scale-[1.03] active:scale-[0.98] transition-all text-base"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>Start Speed Check</span>
                </button>
              )}

              {(state.stage === 'ping' || state.stage === 'download' || state.stage === 'upload') && (
                <div className="flex flex-col items-center space-y-4">
                  <button
                    onClick={cancelTest}
                    className="inline-flex items-center space-x-2 border border-rose-500/30 hover:border-rose-500 bg-rose-500/5 hover:bg-rose-500/10 text-rose-500 font-semibold px-8 py-3.5 rounded-2xl transition-all"
                  >
                    <Square className="w-4 h-4 fill-current" />
                    <span>Cancel Test</span>
                  </button>
                  
                  {/* Test stage information indicators */}
                  <span className="text-xs text-slate-400 animate-pulse">
                    {state.stage === 'ping' && 'Connecting to local nodes...'}
                    {state.stage === 'download' && 'Reading raw stream chunks...'}
                    {state.stage === 'upload' && 'Pushing payload chunks...'}
                  </span>
                </div>
              )}

              {state.stage === 'error' && (
                <div className="text-center space-y-4">
                  <p className="text-rose-500 font-medium text-sm">{state.errorMsg || 'An error occurred during speed check.'}</p>
                  <button
                    onClick={startTest}
                    className="bg-indigo-500 text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-indigo-600 transition-colors"
                  >
                    Retry Test
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Network Info panel card */}
      <NetworkInfo info={networkInfo} loading={!networkInfo && state.stage === 'idle'} />
    </div>
  );
}

import { useState, useEffect } from 'react';
import { getHistory, clearHistory, TestResult } from '../utils/testHistory.js';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Trash2, TrendingUp, Calendar, Zap, ArrowDown, ArrowUp, BarChart2 } from 'lucide-react';
import ResultsCard from '../components/ResultsCard.js';

export default function HistoryPage() {
  const [history, setHistory] = useState<TestResult[]>([]);
  const [selectedRun, setSelectedRun] = useState<TestResult | null>(null);

  const loadHistoryData = () => {
    const data = getHistory();
    setHistory(data);
    if (data.length > 0) {
      setSelectedRun(data[0]); // Auto-select latest run
    } else {
      setSelectedRun(null);
    }
  };

  useEffect(() => {
    loadHistoryData();
  }, []);

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all speed test history?')) {
      clearHistory();
      loadHistoryData();
    }
  };

  // Format history data chronologically (oldest to newest) for Recharts plotting
  const chartData = [...history]
    .reverse()
    .map((run) => ({
      date: new Date(run.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      time: new Date(run.timestamp).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
      Download: run.downloadSpeed,
      Upload: run.uploadSpeed,
      Ping: run.ping,
      Jitter: run.jitter
    }));

  const customTooltipStyle = {
    contentStyle: {
      background: 'rgba(15, 23, 42, 0.9)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      color: '#fff',
    },
    labelStyle: {
      fontWeight: 'bold',
      marginBottom: '4px',
      color: '#94a3b8'
    }
  };

  return (
    <div className="space-y-10 py-4 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold font-display text-slate-800 dark:text-white">
            Performance Analytics
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Analyze trends and historical diagnostics of your connection.
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="inline-flex items-center space-x-2 text-xs font-semibold text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 border border-rose-500/20 hover:border-rose-500/50 bg-rose-500/5 px-4 py-2.5 rounded-xl transition-all w-fit"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        /* Empty State */
        <div className="glass-panel p-16 rounded-3xl text-center space-y-4 border border-dashed border-slate-300 dark:border-slate-800">
          <BarChart2 className="w-16 h-16 mx-auto text-slate-300 dark:text-slate-700 animate-pulse-slow" />
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 font-display">No Diagnostics Yet</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto">
            You haven't run any speed checks yet. Start your first speed test to visualize analytical trends.
          </p>
        </div>
      ) : (
        /* Analytical Dashboard */
        <div className="space-y-8">
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Speed History Chart (Line Chart) */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/80">
              <div className="flex items-center space-x-2 mb-6">
                <TrendingUp className="w-5 h-5 text-indigo-500" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Speed Trends (Mbps)
                </h3>
              </div>

              <div className="h-64 md:h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorDl" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorUl" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.15)" />
                    <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip {...customTooltipStyle} />
                    <Area type="monotone" dataKey="Download" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorDl)" />
                    <Area type="monotone" dataKey="Upload" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorUl)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Ping & Jitter History Chart */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/80">
              <div className="flex items-center space-x-2 mb-6">
                <Zap className="w-5 h-5 text-amber-500" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Latency & Jitter trends (ms)
                </h3>
              </div>

              <div className="h-64 md:h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156, 163, 175, 0.15)" />
                    <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip {...customTooltipStyle} />
                    <Line type="monotone" dataKey="Ping" stroke="#F59E0B" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="Jitter" stroke="#EC4899" strokeWidth={2} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Detailed Selected Run Summary */}
          {selectedRun && (
            <div className="glass-panel p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 animate-fade-in space-y-5">
              <div className="flex items-center space-x-2 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
                <Calendar className="w-4 h-4 text-slate-400" />
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Run Diagnostic Detail — {new Date(selectedRun.timestamp).toLocaleString()}
                </h3>
              </div>
              <ResultsCard
                download={selectedRun.downloadSpeed}
                upload={selectedRun.uploadSpeed}
                ping={selectedRun.ping}
                jitter={selectedRun.jitter}
                duration={selectedRun.duration}
                animate={false}
              />
            </div>
          )}

          {/* Historical Logs List */}
          <div className="glass-panel rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800/80">
            <div className="p-5 border-b border-slate-200/50 dark:border-slate-800/50">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Speed Test Log
              </h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 dark:bg-slate-900/30 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-200/50 dark:border-slate-800/50">
                    <th className="py-4 px-6">Timestamp</th>
                    <th className="py-4 px-6">Download</th>
                    <th className="py-4 px-6">Upload</th>
                    <th className="py-4 px-6">Ping</th>
                    <th className="py-4 px-6">Jitter</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800/50 text-sm">
                  {history.map((run) => (
                    <tr
                      key={run.id}
                      onClick={() => setSelectedRun(run)}
                      className={`hover:bg-slate-100/40 dark:hover:bg-slate-800/20 cursor-pointer transition-colors ${
                        selectedRun?.id === run.id ? 'bg-indigo-500/5 dark:bg-indigo-500/10' : ''
                      }`}
                    >
                      <td className="py-4.5 px-6 font-medium text-slate-600 dark:text-slate-300">
                        {new Date(run.timestamp).toLocaleString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </td>
                      <td className="py-4.5 px-6 font-bold text-emerald-500">
                        <span className="flex items-center space-x-1">
                          <ArrowDown className="w-3.5 h-3.5 opacity-60" />
                          <span>{run.downloadSpeed.toFixed(1)} Mbps</span>
                        </span>
                      </td>
                      <td className="py-4.5 px-6 font-bold text-blue-500">
                        <span className="flex items-center space-x-1">
                          <ArrowUp className="w-3.5 h-3.5 opacity-60" />
                          <span>{run.uploadSpeed.toFixed(1)} Mbps</span>
                        </span>
                      </td>
                      <td className="py-4.5 px-6 text-slate-700 dark:text-slate-300 font-semibold">
                        {run.ping} ms
                      </td>
                      <td className="py-4.5 px-6 text-slate-500 dark:text-slate-400">
                        {run.jitter.toFixed(1)} ms
                      </td>
                      <td className="py-4.5 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => {
                            const updated = history.filter((r) => r.id !== run.id);
                            localStorage.setItem('speedcheck_history', JSON.stringify(updated));
                            loadHistoryData();
                          }}
                          className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-500/10 transition-colors"
                          title="Delete run"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

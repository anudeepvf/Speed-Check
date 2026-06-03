import { Info, HelpCircle, ArrowDown, ArrowUp, Zap, Activity } from 'lucide-react';

export default function AboutPage() {
  const sections = [
    {
      icon: <ArrowDown className="w-6 h-6 text-emerald-500" />,
      title: 'Download Speed',
      desc: 'Download speed refers to how quickly your connection can fetch data from servers on the internet down to your local device (measured in Megabits per second, or Mbps).',
      relevance: 'Essential for viewing ultra-high-definition video streaming, downloading game updates, loading graphic-heavy web content, and retrieving files.'
    },
    {
      icon: <ArrowUp className="w-6 h-6 text-blue-500" />,
      title: 'Upload Speed',
      desc: 'Upload speed dictates how fast your device can push data out to external servers on the internet (measured in Mbps).',
      relevance: 'Critical for hosting smooth video conference calls (Zoom, Teams), uploading media backups to Google Drive or iCloud, sending large email attachments, and live-streaming gameplay.'
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: 'Ping (Latency)',
      desc: 'Ping measures the round-trip time (in milliseconds, ms) required for a small packet of data to travel from your computer to a server and send back a response.',
      relevance: 'The single most critical factor for online multiplayer gaming, voice call responsiveness, and instant web browsing. Pings under 30ms are considered excellent.'
    },
    {
      icon: <Activity className="w-6 h-6 text-pink-500" />,
      title: 'Jitter',
      desc: 'Jitter represents the consistency of your latency over time. It measures the mathematical variance between sequential ping checks.',
      relevance: 'High jitter (large latency swings) causes buffering, voice dropouts, and sudden lag spikes during online activities, even if your average ping appears normal. Jitter should ideally stay under 5ms.'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-4 text-left">
      {/* Page Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-semibold tracking-wider uppercase">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Speed Guide</span>
        </div>
        <h1 className="text-3xl font-extrabold font-display text-slate-800 dark:text-white mt-3">
          Understanding Internet Performance
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          A deep dive into the metrics that define your digital experience.
        </p>
      </div>

      {/* Guide Card Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((sec, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 space-y-4 hover:scale-[1.01] transition-transform duration-200">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-slate-100 dark:bg-slate-900 rounded-xl">
                {sec.icon}
              </div>
              <h3 className="text-lg font-bold font-display text-slate-800 dark:text-slate-200">
                {sec.title}
              </h3>
            </div>
            
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {sec.desc}
            </p>
            
            <div className="bg-slate-100/50 dark:bg-slate-900/40 p-3.5 rounded-xl border border-slate-200/10">
              <div className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">
                Why it matters:
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {sec.relevance}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* FAQs or Methodology Panel */}
      <section className="glass-panel p-6 md:p-8 rounded-3xl border border-indigo-500/5 bg-indigo-500/[0.01] space-y-5">
        <div className="flex items-center space-x-2 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
          <Info className="w-5 h-5 text-indigo-500" />
          <h2 className="text-lg font-bold font-display text-slate-800 dark:text-slate-100">
            Methodology: How does SpeedCheck work?
          </h2>
        </div>

        <div className="text-sm text-slate-600 dark:text-slate-300 space-y-4 leading-relaxed">
          <p>
            When you initiate a test, **SpeedCheck** establishes a connection to our Node.js Express server to perform a sequence of network operations:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-slate-500 dark:text-slate-400">
            <li>
              <strong className="text-slate-700 dark:text-slate-200">Ping Assessment:</strong> We fire multiple HTTP GET requests to the backend server. The duration of each request/response cycle is recorded in milliseconds to measure latency.
            </li>
            <li>
              <strong className="text-slate-700 dark:text-slate-200">Jitter Calculation:</strong> We determine the absolute variations between sequential ping values to examine the consistency of your latency over time.
            </li>
            <li>
              <strong className="text-slate-700 dark:text-slate-200">Download speed checking:</strong> The frontend reads a continuous binary data stream from our `/api/download-test` route. This data is created as uncached random bytes. By monitoring buffer ingestion rate per millisecond, we estimate your download bandwidth.
            </li>
            <li>
              <strong className="text-slate-700 dark:text-slate-200">Upload speed checking:</strong> The client uploads a large chunk of random bytes directly to the `/api/upload-test` post route. We track this upload progress via native XHR listeners, measuring average transfer speed.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

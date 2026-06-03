import { Globe, Monitor, Wifi, MapPin } from 'lucide-react';
import { NetworkInfo as NetInfoType } from '../utils/speedTestEngine.js';

interface NetworkInfoProps {
  info: NetInfoType | null;
  loading?: boolean;
}

export default function NetworkInfo({ info, loading = false }: NetworkInfoProps) {
  if (loading) {
    return (
      <div className="glass-panel p-6 rounded-2xl animate-pulse space-y-4">
        <div className="h-4 bg-slate-300 dark:bg-slate-700 w-1/3 rounded"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-16 bg-slate-300 dark:bg-slate-700 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!info) {
    return null;
  }

  const items = [
    {
      icon: <Globe className="w-5 h-5 text-indigo-500" />,
      label: 'IP Address',
      value: info.ip
    },
    {
      icon: <Monitor className="w-5 h-5 text-purple-500" />,
      label: 'System & Browser',
      value: `${info.os} • ${info.browser}`
    },
    {
      icon: <Wifi className="w-5 h-5 text-blue-500" />,
      label: 'Connection Type',
      value: info.connectionType || 'Wi-Fi / Ethernet'
    },
    {
      icon: <MapPin className="w-5 h-5 text-rose-500" />,
      label: 'Location',
      value: info.location || 'Local Host'
    }
  ];

  return (
    <div className="glass-panel p-6 rounded-2xl border border-indigo-500/5 hover:border-indigo-500/10 transition-colors duration-300">
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-5">
        Client Network Information
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <div key={index} className="flex items-start space-x-3.5 group">
            <div className="p-2.5 bg-slate-100 dark:bg-slate-800/80 rounded-xl text-slate-600 dark:text-slate-400 group-hover:scale-105 transition-transform duration-200">
              {item.icon}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {item.label}
              </span>
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-1 truncate">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

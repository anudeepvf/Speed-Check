import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { TestStage } from '../utils/speedTestEngine.js';

interface GaugeProps {
  speed: number;
  stage: TestStage;
  progress: number;
}

export default function Gauge({ speed, stage, progress }: GaugeProps) {
  // Max speed capacity of the current speedometer arc, scales dynamically to show lower speeds (e.g. 20, 30, 40) accurately
  let maxSpeed = 50;
  if (speed > 500) {
    maxSpeed = 1000;
  } else if (speed > 100) {
    maxSpeed = 500;
  } else if (speed > 50) {
    maxSpeed = 100;
  } else {
    maxSpeed = 50;
  }

  // Use a spring for realistic needle physics (jitter, damping, inertia)
  const animatedSpeed = useSpring(0, {
    stiffness: 60,
    damping: 18,
    mass: 0.8
  });

  useEffect(() => {
    animatedSpeed.set(speed);
  }, [speed, animatedSpeed]);

  // Map speed dynamically to degree rotation (-120 to +120 degrees)
  const needleRotation = useTransform(animatedSpeed, (latest) => -120 + (latest / maxSpeed) * 240);
  
  // Map speed to progress stroke dashoffset
  // Total arc length: radius = 120, circumference = 2 * pi * 120 = 753.98
  // Since our arc is 240 degrees (out of 360), arc length = 753.98 * (240 / 360) = 502.65
  const arcLength = 502.65;
  const strokeDashoffset = useTransform(
    animatedSpeed,
    (latest) => Math.max(0, arcLength - (latest / maxSpeed) * arcLength)
  );

  // Generate tick marks along the arc (-120 to 120 deg)
  const ticks = Array.from({ length: 11 }); // Dynamically scaled 10-interval ticks

  // Stage details styling
  const getStageLabel = () => {
    switch (stage) {
      case 'ping': return 'MEASURING PING';
      case 'download': return 'TESTING DOWNLOAD';
      case 'upload': return 'TESTING UPLOAD';
      case 'completed': return 'TEST COMPLETE';
      case 'error': return 'ERROR';
      default: return 'READY TO RUN';
    }
  };

  const getThemeColors = () => {
    switch (stage) {
      case 'download':
        return {
          stroke: 'url(#downloadGrad)',
          glow: 'rgba(16, 185, 129, 0.4)',
          text: 'text-emerald-500 glow-download'
        };
      case 'upload':
        return {
          stroke: 'url(#uploadGrad)',
          glow: 'rgba(59, 130, 246, 0.4)',
          text: 'text-blue-500 glow-upload'
        };
      case 'ping':
        return {
          stroke: 'url(#pingGrad)',
          glow: 'rgba(245, 158, 11, 0.4)',
          text: 'text-amber-500'
        };
      default:
        return {
          stroke: 'url(#defaultGrad)',
          glow: 'rgba(99, 102, 241, 0.2)',
          text: 'text-indigo-500'
        };
    }
  };

  const colors = getThemeColors();

  return (
    <div className="flex flex-col items-center justify-center relative w-full max-w-[340px] md:max-w-[380px] mx-auto">
      {/* Outer SVG Speedometer */}
      <svg
        viewBox="0 0 300 300"
        className="w-full h-auto drop-shadow-2xl overflow-visible"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="downloadGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" /> {/* Emerald */}
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="uploadGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3B82F6" /> {/* Blue */}
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="pingGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="defaultGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366F1" /> {/* Indigo */}
            <stop offset="100%" stopColor="#EC4899" /> {/* Pink */}
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Speedometer track arc (240 degrees, centered at top/bottom split) */}
        <path
          d="M 64.12 254 A 120 120 0 1 1 235.88 254"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          className="text-slate-200 dark:text-slate-800"
        />

        {/* Active speed progress track */}
        <motion.path
          d="M 64.12 254 A 120 120 0 1 1 235.88 254"
          fill="none"
          stroke={colors.stroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={arcLength}
          style={{ strokeDashoffset }}
          filter="url(#glow)"
        />

        {/* Ticks and Labels */}
        {ticks.map((_, i) => {
          const angleDeg = -120 + i * 24; // 240 degrees range / 10 intervals
          const angleRad = (angleDeg * Math.PI) / 180;
          
          // Coordinate positions
          const innerX = 150 + 105 * Math.sin(angleRad);
          const innerY = 150 - 105 * Math.cos(angleRad);
          const outerX = 150 + 115 * Math.sin(angleRad);
          const outerY = 150 - 115 * Math.cos(angleRad);
          
          // Label coordinate
          const labelX = 150 + 85 * Math.sin(angleRad);
          const labelY = 150 - 85 * Math.cos(angleRad);
          
          // Text value
          const speedValue = Math.round((i * maxSpeed) / 10);

          return (
            <g key={i}>
              <line
                x1={innerX}
                y1={innerY}
                x2={outerX}
                y2={outerY}
                stroke="currentColor"
                strokeWidth={i % 2 === 0 ? "2" : "1"}
                className="text-slate-400 dark:text-slate-600"
              />
              {i % 2 === 0 && (
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  alignmentBaseline="middle"
                  className="text-[9px] font-semibold fill-slate-500 dark:fill-slate-400 font-display"
                >
                  {speedValue}
                </text>
              )}
            </g>
          );
        })}

        {/* Speedometer Center Needle */}
        <motion.g
          style={{ rotate: needleRotation, originX: '150px', originY: '150px' }}
        >
          {/* Needle path */}
          <path
            d="M 148 150 L 150 45 L 152 150 Z"
            fill="url(#defaultGrad)"
            className="drop-shadow-lg shadow-indigo-500/50"
            filter="url(#glow)"
          />
        </motion.g>

        {/* Center Hub */}
        <circle
          cx="150"
          cy="150"
          r="14"
          className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
          strokeWidth="4"
        />
        <circle
          cx="150"
          cy="150"
          r="5"
          className="fill-indigo-500"
        />
      </svg>

      {/* Floating Speed Digital Indicators inside Gauge */}
      <div className="absolute top-[52%] flex flex-col items-center justify-center text-center">
        {/* Dynamic State Text */}
        <span className="text-[10px] tracking-[0.2em] font-bold text-slate-400 dark:text-slate-500 uppercase">
          {getStageLabel()}
        </span>

        {/* Large Speed Count */}
        <div className="flex items-baseline mt-1 select-none">
          <span className={`text-5xl md:text-6xl font-extrabold tracking-tight font-display transition-all duration-300 ${colors.text}`}>
            {speed.toFixed(1)}
          </span>
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 ml-1">
            Mbps
          </span>
        </div>

        {/* Small detail showing download/upload percentage progress bar */}
        {(stage === 'download' || stage === 'upload') && (
          <div className="w-24 bg-slate-200 dark:bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${stage === 'download' ? 'bg-emerald-500' : 'bg-blue-500'}`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

import { Router, Request, Response } from 'express';
import crypto from 'crypto';

const router = Router();

// Pre-generate a 1MB buffer of random data to stream efficiently without CPU overhead
const chunk1MB = crypto.randomBytes(1024 * 1024);

/**
 * GET /api/ping
 * Simulates server latency response
 */
router.get('/ping', (req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.json({ status: 'ok', timestamp: Date.now() });
});

/**
 * GET /api/download-test
 * Streams random bytes to client for download speed measurements
 * Supports query param `size` (in megabytes, max 100MB)
 */
router.get('/download-test', (req: Request, res: Response) => {
  // Prevent all caching
  res.setHeader('Content-Type', 'application/octet-stream');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Content-Disposition', 'attachment; filename=speedtest.bin');

  // Parse size query parameter (in MB), default to 25MB, cap at 100MB
  const requestedSizeMB = parseInt(req.query.size as string, 10) || 25;
  const sizeMB = Math.min(Math.max(requestedSizeMB, 1), 100);
  const totalSizeBytes = sizeMB * 1024 * 1024;

  res.setHeader('Content-Length', totalSizeBytes.toString());

  let bytesSent = 0;
  
  function sendChunks() {
    while (bytesSent < totalSizeBytes) {
      const remaining = totalSizeBytes - bytesSent;
      const currentChunkSize = Math.min(remaining, chunk1MB.length);
      
      // If we need the full 1MB chunk, write it. Otherwise, slice it.
      const chunk = currentChunkSize === chunk1MB.length ? chunk1MB : chunk1MB.subarray(0, currentChunkSize);
      
      const canContinue = res.write(chunk);
      bytesSent += currentChunkSize;

      if (!canContinue) {
        // Wait for drain event if kernel buffer is full
        res.once('drain', sendChunks);
        return;
      }
    }
    res.end();
  }

  sendChunks();
});

/**
 * POST /api/upload-test
 * Consumes upload body and measures speed / duration
 */
router.post('/upload-test', (req: Request, res: Response) => {
  const startTime = Date.now();
  let receivedBytes = 0;

  req.on('data', (chunk: Buffer) => {
    receivedBytes += chunk.length;
  });

  req.on('end', () => {
    const endTime = Date.now();
    const durationMs = endTime - startTime;
    
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.json({
      status: 'ok',
      receivedBytes,
      durationMs,
      timestamp: Date.now()
    });
  });

  req.on('error', (err) => {
    console.error('Upload connection error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Connection interrupted' });
    }
  });
});

/**
 * GET /api/network-info
 * Returns request IP and metadata
 */
router.get('/network-info', (req: Request, res: Response) => {
  const userAgent = req.headers['user-agent'] || '';
  
  // Clean client IP parsing
  let ip = req.ip || req.socket.remoteAddress || '127.0.0.1';
  if (ip.startsWith('::ffff:')) {
    ip = ip.substring(7);
  } else if (ip === '::1') {
    ip = '127.0.0.1';
  }

  // Basic User-Agent parsing
  let browser = 'Unknown';
  let os = 'Unknown';
  let device = 'Desktop';

  if (/chrome|crios/i.test(userAgent)) {
    browser = 'Google Chrome';
  } else if (/firefox|iceweasel/i.test(userAgent)) {
    browser = 'Mozilla Firefox';
  } else if (/safari/i.test(userAgent) && !/chrome/i.test(userAgent)) {
    browser = 'Apple Safari';
  } else if (/edge|edg/i.test(userAgent)) {
    browser = 'Microsoft Edge';
  } else if (/opr/i.test(userAgent)) {
    browser = 'Opera';
  }

  if (/windows/i.test(userAgent)) {
    os = 'Windows';
  } else if (/macintosh|mac os x/i.test(userAgent)) {
    os = 'macOS';
  } else if (/linux/i.test(userAgent) && !/android/i.test(userAgent)) {
    os = 'Linux';
  } else if (/android/i.test(userAgent)) {
    os = 'Android';
    device = 'Mobile';
  } else if (/iphone|ipad|ipod/i.test(userAgent)) {
    os = 'iOS';
    device = /ipad/i.test(userAgent) ? 'Tablet' : 'Mobile';
  }

  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.json({
    ip,
    browser,
    os,
    device,
    userAgent,
    connectionType: 'Ethernet/Wi-Fi', // Standard fallback representation
    location: 'Local Network' // Fallback for local dev server
  });
});

export default router;

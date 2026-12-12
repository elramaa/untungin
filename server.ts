import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';
const HOST = '0.0.0.0';
const PORT = Number(process.env.PORT) || 8080;

interface EnvStatus {
  supabaseConfigured: boolean;
  geminiConfigured: boolean;
  missingVars: string[];
}

function isRealEnvValue(value: string | undefined, placeholders: string[]): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return !placeholders.includes(trimmed);
}

function inspectEnvironment(): EnvStatus {
  const missingVars: string[] = [];

  const hasSupabaseUrl = isRealEnvValue(process.env.SUPABASE_URL, ['MY_SUPABASE_URL']);
  const hasSupabaseServiceKey = isRealEnvValue(
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    ['MY_SUPABASE_SERVICE_ROLE_KEY']
  );
  const hasGeminiKey = isRealEnvValue(process.env.GEMINI_API_KEY, [
    'MY_GEMINI_API_KEY',
  ]);

  if (!hasSupabaseUrl) missingVars.push('SUPABASE_URL');
  if (!hasSupabaseServiceKey) missingVars.push('SUPABASE_SERVICE_ROLE_KEY');
  if (!hasGeminiKey) missingVars.push('GEMINI_API_KEY');

  return {
    supabaseConfigured: hasSupabaseUrl && hasSupabaseServiceKey,
    geminiConfigured: hasGeminiKey,
    missingVars,
  };
}

function logEnvironmentReadiness(status: EnvStatus): void {
  if (status.missingVars.length === 0) {
    console.log('[Untungin Server] Seluruh variabel environment eksternal terkonfigurasi.');
    return;
  }

  console.warn(
    `[Untungin Server] Peringatan konfigurasi: Variabel environment berikut belum diatur atau masih placeholder: ${status.missingVars.join(', ')}. Aplikasi berjalan dalam mode data demonstrasi lokal.`
  );
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  const envStatus = inspectEnvironment();
  logEnvironmentReadiness(envStatus);

  // Healthcheck endpoint for Google Cloud Run
  app.get('/api/health', (_req: Request, res: Response) => {
    const currentStatus = inspectEnvironment();
    res.status(200).json({
      status: 'ok',
      service: 'untungin-web',
      environment: isProduction ? 'production' : 'development',
      host: HOST,
      port: PORT,
      integrations: {
        supabaseConfigured: currentStatus.supabaseConfigured,
        geminiConfigured: currentStatus.geminiConfigured,
      },
      timestamp: new Date().toISOString(),
    });
  });

  // Server-side integration readiness check (no secret values exposed)
  app.get('/api/config/status', (_req: Request, res: Response) => {
    const currentStatus = inspectEnvironment();
    res.status(200).json({
      supabaseConfigured: currentStatus.supabaseConfigured,
      geminiConfigured: currentStatus.geminiConfigured,
      missingVariables: currentStatus.missingVars,
      mode: currentStatus.supabaseConfigured ? 'database-ready' : 'demo-local',
    });
  });

  // Future Supabase PostgreSQL server-side gateway
  app.get('/api/business/snapshot', (_req: Request, res: Response) => {
    const currentStatus = inspectEnvironment();
    if (!currentStatus.supabaseConfigured) {
      console.error(
        '[Untungin Server] Permintaan /api/business/snapshot gagal: SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum dikonfigurasi.'
      );
      res.status(503).json({
        error: 'Konfigurasi database server belum lengkap.',
        message:
          'Variabel environment SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY belum diatur di server. Gunakan mode data demonstrasi lokal atau lengkapi konfigurasi environment server.',
      });
      return;
    }

    res.status(501).json({
      error: 'Integrasi penyimpanan PostgreSQL belum diaktifkan.',
      message:
        'Kredensial server terdeteksi, namun skema dan kueri Supabase PostgreSQL dijadwalkan pada tahap integrasi berikutnya.',
    });
  });

  // Future Gemini API server-side proxy
  app.post('/api/ai/insights', (_req: Request, res: Response) => {
    const currentStatus = inspectEnvironment();
    if (!currentStatus.geminiConfigured) {
      console.error(
        '[Untungin Server] Permintaan /api/ai/insights gagal: GEMINI_API_KEY belum dikonfigurasi di server.'
      );
      res.status(503).json({
        error: 'Konfigurasi layanan AI server belum lengkap.',
        message:
          'Variabel environment GEMINI_API_KEY belum diatur pada sisi server. Tambahkan kunci API melalui pengaturan Secrets sebelum mengaktifkan fitur AI.',
      });
      return;
    }

    res.status(501).json({
      error: 'Endpoint analitik AI belum diaktifkan.',
      message:
        'Proxy server-side Gemini API siap digunakan pada tahap pengembangan fitur AI berikutnya.',
    });
  });

  // Catch unknown /api routes cleanly
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({
      error: 'Endpoint tidak ditemukan.',
    });
  });

  if (!isProduction) {
    // Development mode: mount Vite dev server middleware
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production mode: serve compiled static bundle from dist/
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');

    if (!fs.existsSync(indexHtmlPath)) {
      console.error(
        `[Untungin Server] KESALAHAN FATAL: File build produksi tidak ditemukan di ${indexHtmlPath}. Jalankan 'npm run build' terlebih dahulu.`
      );
    }

    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1h',
      })
    );

    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api')) {
        next();
        return;
      }
      if (!fs.existsSync(indexHtmlPath)) {
        res.status(500).send(
          'Build produksi belum tersedia. Jalankan "npm run build" sebelum memulai server produksi.'
        );
        return;
      }
      res.sendFile(indexHtmlPath);
    });
  }

  return app;
}

createApp()
  .then((app) => {
    const server = app.listen(PORT, HOST, () => {
      console.log(
        `[Untungin Server] Berjalan di http://${HOST}:${PORT} (mode: ${isProduction ? 'production' : 'development'})`
      );
    });

    const shutdown = (signal: string) => {
      console.log(`[Untungin Server] Menerima sinyal ${signal}, menutup server...`);
      server.close(() => {
        console.log('[Untungin Server] Server ditutup dengan aman.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  })
  .catch((err) => {
    console.error('[Untungin Server] Gagal menjalankan server:', err);
    process.exit(1);
  });

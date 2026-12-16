import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import { ɵsetAngularAppEngineManifest, ɵsetAngularAppManifest } from '@angular/ssr';
import express from 'express';
import http from 'node:http';
import https from 'node:https';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

const app = express();

let angularApp: any;
const initPromise = (async () => {
  try {
    // Load manifests manually before initializing the engine
    const manifestPath = resolve(serverDistFolder, 'angular-app-manifest.mjs');
    const engineManifestPath = resolve(serverDistFolder, 'angular-app-engine-manifest.mjs');

    // Use pathToFileURL to ensure valid file URLs on all platforms
    const { default: manifest } = await import(pathToFileURL(manifestPath).href);
    const { default: engineManifest } = await import(pathToFileURL(engineManifestPath).href);

    ɵsetAngularAppManifest(manifest);
    ɵsetAngularAppEngineManifest(engineManifest);

    angularApp = new AngularNodeAppEngine();
  } catch (e) {
    console.error('CRITICAL ERROR: Failed to initialize AngularNodeAppEngine', e);
  }
})();

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/**', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

/**
 * Optional internal Docker reverse proxy (enabled only when INTERNAL_API_URL / INTERNAL_MINIO_URL is set).
 * Keeps old deployments completely unchanged when these env vars are not provided.
 */
function createInternalProxy(targetBaseUrl: string) {
  const target = new URL(targetBaseUrl);
  const client = target.protocol === 'https:' ? https : http;
  const basePath = target.pathname.replace(/\/$/, '');

  return (req: express.Request, res: express.Response) => {
    const upstreamPath = `${basePath}${req.url.startsWith('/') ? req.url : `/${req.url}`}`;
    const headers: http.OutgoingHttpHeaders = {
      ...req.headers,
      host: target.host,
      'x-forwarded-host': req.headers['x-forwarded-host'] || req.headers.host || '',
      'x-forwarded-proto': req.headers['x-forwarded-proto'] || req.protocol || 'http',
    };

    const proxyReq = client.request(
      {
        hostname: target.hostname,
        port: target.port || (target.protocol === 'https:' ? 443 : 80),
        path: upstreamPath,
        method: req.method,
        headers,
      },
      (proxyRes) => {
        res.writeHead(proxyRes.statusCode || 502, proxyRes.headers);
        proxyRes.pipe(res);
      },
    );

    proxyReq.on('error', (err) => {
      console.error(`[Internal Proxy Error -> ${targetBaseUrl}${upstreamPath}]:`, err.message);
      if (!res.headersSent) {
        res.status(502).json({ message: 'Bad Gateway: Internal upstream unavailable' });
      }
    });

    req.on('aborted', () => {
      proxyReq.destroy();
    });

    req.pipe(proxyReq);
  };
}

const internalApiUrl = process.env['INTERNAL_API_URL'];
if (internalApiUrl) {
  console.log(`🔁 Internal API proxy enabled: /api-proxy -> ${internalApiUrl}`);
  app.use('/api-proxy', createInternalProxy(internalApiUrl));
}

const internalMinioUrl = process.env['INTERNAL_MINIO_URL'];
if (internalMinioUrl) {
  console.log(`🔁 Internal MinIO proxy enabled: /media-proxy -> ${internalMinioUrl}`);
  app.use('/media-proxy', createInternalProxy(internalMinioUrl));
}

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

// Fallback alias for /images/qrcodemoi.jpg
app.get('/images/qrcodemoi.jpg', (req, res) => {
  res.redirect(301, '/images/qr-congty2.jpg');
});

// Guard static asset routes so missing files do NOT fallback to SSR HTML
app.use(['/images', '/assets'], (req, res) => {
  res.status(404).set('Cache-Control', 'no-store, no-cache, must-revalidate').send('Static file not found');
});

app.use((req, res, next) => {
  if (/\.(jpe?g|png|gif|svg|webp|ico|css|js|map|woff2?|ttf|eot)$/i.test(req.path)) {
    res.status(404).set('Cache-Control', 'no-store, no-cache, must-revalidate').send('File not found');
    return;
  }
  next();
});



/**
 * Handle all other requests by rendering the Angular application.
 */
app.use('/**', (req, res, next) => {
  initPromise.then(() => {
    if (!angularApp) {
      return next(new Error('AngularNodeAppEngine not initialized'));
    }
    angularApp
      .handle(req)
      .then((response: any) =>
        response ? writeResponseToNodeResponse(response, res) : next(),
      )
      .catch(next);
  });
});

/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4301.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4301;
  app.listen(port, () => {
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * The request handler used by the Angular CLI (dev-server and during build).
 */
export const reqHandler = createNodeRequestHandler(app);


export default {
  basePath: '/',
  supportedLocales: {
    "en-US": ""
  },
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
  assets: {
    'index.server.html': {
      text: () => import('node:fs/promises').then(fs => fs.readFile(new URL('./index.server.html', import.meta.url), 'utf-8')),
      size: 0,
      hash: 'manual'
    },
    'styles-X63PUF5D.css': {
      text: () => import('node:fs/promises').then(fs => fs.readFile(new URL('../browser/styles-X63PUF5D.css', import.meta.url), 'utf-8')),
      size: 0,
      hash: 'manual'
    }
  },
};

// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Refuses to start the dev or preview server on anything but loopback.
 *
 * `server.host` below pins it, but `astro dev --host` would override that from the command line
 * and publish the site to every network the machine is on. Flags are merged into the config
 * before this hook runs, so it sees them too.
 */
const LOOPBACK = ['127.0.0.1', 'localhost', '::1'];

/** @returns {import('astro').AstroIntegration} */
function loopbackOnly() {
  return {
    name: 'loopback-only',
    hooks: {
      'astro:config:setup': ({ config }) => {
        const host = config.server.host;
        if (host === false || (typeof host === 'string' && LOOPBACK.includes(host))) return;
        throw new Error(
          `Refusing to listen on ${host === true ? '0.0.0.0' : host}. ` +
            'The dev and preview servers only listen on 127.0.0.1.',
        );
      },
    },
  };
}

export default defineConfig({
  // A user site, so it is served from the root: no `base`. Project sites such as /chordlight/
  // are deployed from their own repos under the same origin, so never add a page at their paths.
  site: 'https://andrewbrooke.github.io',
  output: 'static',
  server: { host: '127.0.0.1' },
  integrations: [loopbackOnly()],
});

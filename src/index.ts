import { Router } from './router';
import { shorten } from './routes/shorten';
import { redirect } from './routes/redirect';
import { stats } from './routes/stats';
import { debug } from './routes/debug';

const router = new Router();
router.add('POST', '/shorten', shorten);
router.add('GET', '/s/:id/stats', stats);
router.add('GET', '/s/:id', redirect);
router.add('GET', '/shorten', async () => Response.json({ message: 'Use POST to shorten URLs' }));

// Secret admin-only debug page
router.add('GET', '/shortener-debug-page', debug);

export default {
  fetch: (request, env) => router.handle(request, env),
} satisfies ExportedHandler<Env>;

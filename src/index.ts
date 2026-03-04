import { Router } from './router';
import { shorten } from './routes/shorten';
import { redirect } from './routes/redirect';

const router = new Router();
router.add('POST', '/shorten', shorten);
router.add('GET', '/s/:id', redirect);

export default {
  fetch: (request, env) => router.handle(request, env),
} satisfies ExportedHandler<Env>;

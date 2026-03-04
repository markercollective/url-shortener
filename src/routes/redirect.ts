import { findUrlById } from '../services/url-store';

export async function redirect(_request: Request, env: Env, params: Record<string, string>): Promise<Response> {
  const target = await findUrlById(env.URLS, params.id);

  if (!target) {
    return new Response('Not Found', { status: 404 });
  }

  return Response.redirect(target, 302);
}

import { storeUrl } from '../services/url-store';

export async function shorten(request: Request, env: Env, _params: Record<string, string>): Promise<Response> {
  const body = await request.json<{ url: string }>();

  if (!body.url) {
    return Response.json({ error: 'Missing url' }, { status: 400 });
  }

  const id = await storeUrl(env.URLS, body.url);
  const origin = new URL(request.url).origin;
  const shortUrl = `${origin}/s/${id}`;
  return Response.json({ id, shortUrl });
}

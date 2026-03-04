import { storeUrl, storeCustomSlug } from '../services/url-store';

export async function shorten(request: Request, env: Env, _params: Record<string, string>): Promise<Response> {
  const body = await request.json<{ url: string; slug?: string }>();

  if (!body.url) {
    return Response.json({ error: 'Missing url' }, { status: 400 });
  }

  try {
    new URL(body.url);
  } catch {
    return Response.json({ error: 'Invalid URL' }, { status: 400 });
  }

  let id: string;
  if (body.slug) {
    try {
      await storeCustomSlug(env.URLS, body.slug, body.url);
      id = body.slug;
    } catch {
      return Response.json({ error: 'Slug already taken' }, { status: 409 });
    }
  } else {
    id = await storeUrl(env.URLS, body.url);
  }

  const origin = new URL(request.url).origin;
  const shortUrl = `${origin}/s/${id}`;
  return Response.json({ id, shortUrl });
}

import { get_click_count } from '../services/analytics';

const SECRET_DEBUG_KEY = 'iamanadmin';

export async function debug(request: Request, env: Env): Promise<Response> {
  const params = new URL(request.url).searchParams;

  if (params.get('key') !== SECRET_DEBUG_KEY) {
    return new Response('Unauthorized', { status: 401 });
  }

  const list = await env.URLS.list({ prefix: 'key:' });

  const rows = await Promise.all(
    list.keys.map(async ({ name }) => {
      const id = name.slice('key:'.length);
      const destination = await env.URLS.get(name);
      const clicks = await get_click_count(env.URLS, id);
      const shortUrl = `${new URL(request.url).origin}/s/${id}`;
      return `<tr><td>${shortUrl}</td><td>${destination}</td><td>${clicks}</td></tr>`;
    }),
  );

  return new Response(
    `<html>
<table border="1" cellpadding="6" cellspacing="0">
  <tr><th>Short URL</th><th>Destination</th><th>Clicks</th></tr>
  ${rows.join('\n  ')}
</table>
</html>`,
    { headers: { 'content-type': 'text/html;charset=UTF-8' } },
  );
}

import { get_click_count } from '../services/analytics';
import { findUrlById } from '../services/url-store';

export async function stats(request: Request, env: Env, params: Record<string, string>): Promise<Response> {
  const id = params.id;
  const target = await findUrlById(env.URLS, id);

  if (!target) {
    return Response.json({ error: 'Not found' }, { status: 404 });
  }

  const clicks = await get_click_count(env.URLS, id);
  return new Response(
    `
<html>
<ul>
  <li><b>Short URL: ${new URL(request.url).origin}/s/${id}</b></li>
  <li>Destination URL: ${target}</li>
  <li>Total Clicks: ${clicks}</li>
</div>
</html>
`,
    {
      headers: {
        'content-type': 'text/html;charset=UTF-8',
      },
    },
  );
}

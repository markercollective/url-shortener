type RouteHandler = (request: Request, env: Env, params: Record<string, string>) => Promise<Response>;

interface Route {
  method: string;
  pattern: RegExp;
  paramNames: string[];
  handler: RouteHandler;
}

export class Router {
  private routes: Route[] = [];

  add(method: string, pattern: string, handler: RouteHandler): void {
    const paramNames: string[] = [];
    const regexStr = pattern.replace(/:([^/]+)/g, (_, name) => {
      paramNames.push(name);
      return '([^/]+)';
    });
    this.routes.push({
      method,
      // Allow an optional trailing slash
      pattern: new RegExp(`^${regexStr}\/?`),
      paramNames,
      handler,
    });
  }

  async handle(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    for (const route of this.routes) {
      if (route.method !== request.method) continue;
      const match = url.pathname.match(route.pattern);
      console.log(`Checking route: ${route.pattern} v.s. ${url.pathname}, match: ${!!match}`);
      if (!match) continue;

      const params: Record<string, string> = {};
      route.paramNames.forEach((name, i) => {
        params[name] = match[i + 1];
      });
      return route.handler(request, env, params);
    }

    return new Response('Not Found', { status: 404 });
  }
}

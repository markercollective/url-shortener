function getIdKey(id: number | string): string {
  return `key:${String(id)}`;
}

export async function storeUrl(kv: KVNamespace, url: string): Promise<string> {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const id = btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');

  await kv.put(getIdKey(id), url);
  return id;
}

export async function storeCustomSlug(kv: KVNamespace, slug: string, url: string): Promise<void> {
  const existing = await kv.get(getIdKey(slug));
  if (existing) {
    throw new Error('Slug already taken');
  }
  await kv.put(getIdKey(slug), url);
}

export async function findUrlById(kv: KVNamespace, id: string): Promise<string | null> {
  return kv.get(getIdKey(id));
}

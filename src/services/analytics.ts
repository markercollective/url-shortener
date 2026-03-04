export async function record_click(kv: KVNamespace, id: string): Promise<void> {
  const key = `clicks:${id}`;
  const current = await kv.get(key);
  const clicks = current ? current + 1 : 1;
  await kv.put(key, String(clicks));
}

export async function get_click_count(kv: KVNamespace, id: string): Promise<number> {
  const clicks = await kv.get(`clicks:${id}`);
  return clicks ? Number(clicks) : 0;
}

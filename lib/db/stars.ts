import { createClient, type Client } from "@libsql/client";

const DEFAULT_STARS = 5;
const STAR_KEY = "profile_stars";

function getClient(): Client | null {
  const url = process.env.TURSO_DATABASE_URL;
  if (!url) return null;

  return createClient({
    url,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });
}

async function ensureTable(client: Client) {
  await client.execute(`
    CREATE TABLE IF NOT EXISTS site_stats (
      key TEXT PRIMARY KEY,
      value INTEGER NOT NULL
    )
  `);
  await client.execute({
    sql: `INSERT OR IGNORE INTO site_stats (key, value) VALUES (?, ?)`,
    args: [STAR_KEY, DEFAULT_STARS],
  });
}

export async function getProfileStars(): Promise<number> {
  const client = getClient();
  if (!client) return DEFAULT_STARS;

  try {
    await ensureTable(client);
    const result = await client.execute({
      sql: `SELECT value FROM site_stats WHERE key = ?`,
      args: [STAR_KEY],
    });
    const row = result.rows[0];
    return typeof row?.value === "number" ? row.value : DEFAULT_STARS;
  } catch {
    return DEFAULT_STARS;
  }
}

export async function incrementProfileStars(): Promise<number> {
  const client = getClient();
  if (!client) return DEFAULT_STARS;

  await ensureTable(client);
  await client.execute({
    sql: `UPDATE site_stats SET value = value + 1 WHERE key = ?`,
    args: [STAR_KEY],
  });

  const result = await client.execute({
    sql: `SELECT value FROM site_stats WHERE key = ?`,
    args: [STAR_KEY],
  });
  const row = result.rows[0];
  return typeof row?.value === "number" ? row.value : DEFAULT_STARS;
}

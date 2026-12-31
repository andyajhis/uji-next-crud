import { Pool } from "pg";

let pool;
let ready;

export async function query(sql, values) {
  pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
  ready ??= pool
    .query("CREATE TABLE IF NOT EXISTS catatan (id serial PRIMARY KEY, judul text NOT NULL, dibuat timestamptz NOT NULL DEFAULT now())")
    .catch((error) => {
      ready = undefined;
      throw error;
    });
  await ready;
  return pool.query(sql, values);
}

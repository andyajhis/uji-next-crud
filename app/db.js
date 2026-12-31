import mysql from "mysql2/promise";

let pool;
let ready;

export async function query(sql, values) {
  pool ??= mysql.createPool({ uri: process.env.DATABASE_URL, connectionLimit: 5 });
  ready ??= pool
    .query("CREATE TABLE IF NOT EXISTS catatan (id int AUTO_INCREMENT PRIMARY KEY, judul varchar(200) NOT NULL, dibuat timestamp NOT NULL DEFAULT current_timestamp())")
    .catch((error) => {
      ready = undefined;
      throw error;
    });
  await ready;
  const [rows] = await pool.query(sql, values);
  return rows;
}

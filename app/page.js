import { add, remove, update } from "./actions";
import { query } from "./db";

export const dynamic = "force-dynamic";

export default async function Page() {
  const rows = await query("SELECT id, judul FROM catatan ORDER BY id DESC LIMIT 100");
  return (
    <main>
      <h1>Uji CRUD Next.js versi 2</h1>
      <form action={add}>
        <input name="judul" placeholder="Catatan baru" required maxLength={200} />
        <button>Tambah</button>
      </form>
      <p>{rows.length} catatan</p>
      <ul>
        {rows.map((row) => (
          <li key={row.id}>
            <form action={update}>
              <input type="hidden" name="id" value={row.id} />
              <input name="judul" defaultValue={row.judul} required maxLength={200} />
              <button>Simpan</button>
              <button formAction={remove}>Hapus</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}

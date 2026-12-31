import { redirect } from "next/navigation";
import { add, remove, update } from "./actions";
import { currentUser } from "./auth";
import { db } from "./db";

export const dynamic = "force-dynamic";

export default async function Page() {
  throw new Error("sengaja rusak untuk uji");
  const user = await currentUser();
  if (!user) redirect("/masuk");
  const rows = await db.catatan.findMany({ where: { pemilikId: user.id }, orderBy: { id: "desc" }, take: 100 });
  return (
    <main>
      <h1>Uji Next.js Prisma versi 2</h1>
      <p>Masuk sebagai {user.email} · <a href="/api/auth/signout">Keluar</a></p>
      <form action={add}>
        <input name="judul" placeholder="Catatan baru" required maxLength={190} />
        <button>Tambah</button>
      </form>
      <p>{rows.length} catatan</p>
      <ul>
        {rows.map((row) => (
          <li key={row.id}>
            <form action={update}>
              <input type="hidden" name="id" value={row.id} />
              <input name="judul" defaultValue={row.judul} required maxLength={190} />
              <button>Simpan</button>
              <button formAction={remove}>Hapus</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}

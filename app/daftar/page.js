import { register } from "../actions";

export default function Daftar({ searchParams }) {
  return (
    <main>
      <h1>Daftar</h1>
      {searchParams?.gagal && <p>Pendaftaran ditolak: akun sudah ada, atau sandi kurang dari 8 karakter.</p>}
      <form action={register}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="sandi" type="password" placeholder="Sandi (min. 8)" required minLength={8} />
        <button>Daftar</button>
      </form>
      <p><a href="/masuk">Sudah punya akun? Masuk</a></p>
    </main>
  );
}

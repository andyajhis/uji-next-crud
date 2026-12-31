"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function Masuk() {
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = await signIn("credentials", { email: form.get("email"), sandi: form.get("sandi"), redirect: false });
    if (result?.ok) window.location.href = "/";
    else setError("Email atau sandi salah.");
  }
  return (
    <main>
      <h1>Masuk</h1>
      {error && <p>{error}</p>}
      <form onSubmit={submit}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="sandi" type="password" placeholder="Sandi" required />
        <button>Masuk</button>
      </form>
      <p><a href="/daftar">Belum punya akun? Daftar</a></p>
    </main>
  );
}

"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { currentUser } from "./auth";
import { db } from "./db";

// Hanya akun pertama yang boleh mendaftar, supaya situs uji tidak bisa dipakai orang lain.
export async function register(form) {
  const email = String(form.get("email") || "").trim();
  const sandi = String(form.get("sandi") || "");
  if (!email || sandi.length < 8 || (await db.pengguna.count()) > 0) redirect("/daftar?gagal=1");
  await db.pengguna.create({ data: { email, sandi: await bcrypt.hash(sandi, 12) } });
  redirect("/masuk");
}

async function owner() {
  const user = await currentUser();
  if (!user) redirect("/masuk");
  return user;
}

const title = (form) => String(form.get("judul") || "").trim().slice(0, 190);

export async function add(form) {
  const user = await owner();
  if (title(form)) await db.catatan.create({ data: { judul: title(form), pemilikId: user.id } });
  revalidatePath("/");
}

export async function update(form) {
  const user = await owner();
  if (title(form)) await db.catatan.updateMany({ where: { id: Number(form.get("id")), pemilikId: user.id }, data: { judul: title(form) } });
  revalidatePath("/");
}

export async function remove(form) {
  const user = await owner();
  await db.catatan.deleteMany({ where: { id: Number(form.get("id")), pemilikId: user.id } });
  revalidatePath("/");
}

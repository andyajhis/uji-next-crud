"use server";

import { revalidatePath } from "next/cache";
import { query } from "./db";

const title = (form) => String(form.get("judul") || "").trim().slice(0, 200);

export async function add(form) {
  if (title(form)) await query("INSERT INTO catatan (judul) VALUES ($1)", [title(form)]);
  revalidatePath("/");
}

export async function update(form) {
  if (title(form)) await query("UPDATE catatan SET judul = $1 WHERE id = $2", [title(form), Number(form.get("id"))]);
  revalidatePath("/");
}

export async function remove(form) {
  await query("DELETE FROM catatan WHERE id = $1", [Number(form.get("id"))]);
  revalidatePath("/");
}

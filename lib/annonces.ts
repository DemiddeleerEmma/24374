"use server";

import { asc, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { annoncesTable } from "@/db/schema";

export async function getAnnonces() {
  return await db.select().from(annoncesTable).orderBy(asc(annoncesTable.id));
}

export async function getAnnonce(id: number) {
  const [annonce] = await db
    .select()
    .from(annoncesTable)
    .where(eq(annoncesTable.id, id));
  return annonce;
}

export async function createAnnonce(form: FormData) {
  await db.insert(annoncesTable).values({
    title: String(form.get("title")),
    content: String(form.get("content")),
    price: Number(form.get("price")),
  });
  revalidatePath("/");
  redirect("/");
}

export async function editAnnonce(form: FormData) {
  await db
    .update(annoncesTable)
    .set({
      title: String(form.get("title")),
      content: String(form.get("content")),
      price: Number(form.get("price")),
    })
    .where(eq(annoncesTable.id, Number(form.get("id"))));
  revalidatePath("/");
  revalidatePath(`/listings/${form.get("id")}`);
  redirect("/");
}

export async function deleteAnnonce(id: number) {
  await db.delete(annoncesTable).where(eq(annoncesTable.id, id));
  revalidatePath("/");
  redirect("/");
}

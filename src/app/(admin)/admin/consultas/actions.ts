"use server";

import { revalidatePath } from "next/cache";
import { getRepos } from "@/lib/repositories";
import { requireCurrentUser } from "@/lib/auth/getCurrentUser";

export async function marcarAtendidaAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const user = await requireCurrentUser();
  if (user.role !== "admin" && user.role !== "coordinador") {
    throw new Error("FORBIDDEN");
  }

  const repos = await getRepos();
  await repos.consultas.marcarAtendido(id, user.id);
  revalidatePath("/admin/consultas");
}

"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { productTable } from "@/db/schema";
import { tenantOwnerAction } from "@/lib/safe-action";

import {
  type ToggleProductVisibilitySchema,
  toggleProductVisibilitySchema,
} from "./schema";

export const toggleProductVisibilityAction = tenantOwnerAction<
  ToggleProductVisibilitySchema,
  { success: boolean; error?: string }
>(async (input, ctx) => {
  const { productId, isHidden } = toggleProductVisibilitySchema.parse(input);

  // 🛡️ O filtro por storeId impede alterar produto de outra loja
  const updated = await db
    .update(productTable)
    .set({ isHidden, updatedAt: new Date() })
    .where(
      and(
        eq(productTable.id, productId),
        eq(productTable.storeId, ctx.storeId),
      ),
    )
    .returning({ id: productTable.id });

  if (updated.length === 0) {
    return { success: false, error: "Produto não encontrado nesta loja." };
  }

  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${productId}`);
  // O proxy reescreve a vitrine para /store/[storeSlug]
  revalidatePath("/store/[storeSlug]", "layout");

  return { success: true };
});

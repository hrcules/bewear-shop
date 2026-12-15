"use client";

import { useTransition } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { toggleProductVisibilityAction } from "@/actions/toggle-product-visibility";
import { Button } from "@/components/ui/button";

interface ToggleVisibilityButtonProps {
  productId: string;
  isHidden: boolean;
  variant?: "ghost" | "outline";
}

export function ToggleVisibilityButton({
  productId,
  isHidden,
  variant = "ghost",
}: ToggleVisibilityButtonProps) {
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    startTransition(async () => {
      try {
        const result = await toggleProductVisibilityAction({
          productId,
          isHidden: !isHidden,
        });

        if (!result.success) {
          toast.error(result.error);
          return;
        }

        toast.success(
          isHidden
            ? "Produto visível na loja novamente."
            : "Produto ocultado da loja.",
        );
      } catch {
        toast.error("Erro inesperado ao alterar a visibilidade do produto.");
      }
    });
  };

  const Icon = isPending ? Loader2 : isHidden ? Eye : EyeOff;

  return (
    <Button
      variant={variant}
      size="sm"
      onClick={handleToggle}
      disabled={isPending}
    >
      <Icon className={isPending ? "h-4 w-4 animate-spin" : "h-4 w-4"} />
      {isHidden ? "Mostrar na loja" : "Ocultar"}
    </Button>
  );
}

import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { formatCentsToBRL } from "@/helpers/money";

interface CartSummaryItemProps {
  id: string;
  name: string;
  variantName: string;
  quantity: number;
  priceInCents: number;
  imageUrl: string;
  isUnavailable: boolean;
}

export default function CartSummaryItem({
  id,
  name,
  variantName,
  imageUrl,
  quantity,
  priceInCents,
  isUnavailable,
}: CartSummaryItemProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-4">
        <Image
          src={imageUrl}
          alt={name}
          width={78}
          height={78}
          className="rounded-lg"
        />
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-muted-foreground text-xs font-medium">
            {variantName} | Qtd: {quantity}
          </p>
          {isUnavailable && <Badge variant="destructive">Indisponível</Badge>}
        </div>
      </div>
      <div className="flex flex-col items-end justify-center gap-2">
        <p
          className={
            isUnavailable
              ? "text-muted-foreground text-sm font-bold line-through"
              : "text-sm font-bold"
          }
        >
          {formatCentsToBRL(priceInCents * quantity)}
        </p>
      </div>
    </div>
  );
}

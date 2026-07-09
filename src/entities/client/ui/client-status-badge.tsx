import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { CLIENT_STATUS_LABELS, ClientStatus } from "../model/types";

const STATUS_STYLES: Record<ClientStatus, string> = {
  [ClientStatus.NEW]:
    "border-blue-200 bg-blue-50 text-blue-700",
  [ClientStatus.IN_PROGRESS]:
    "border-amber-200 bg-amber-50 text-amber-700",
  [ClientStatus.CLOSED]:
    "border-emerald-200 bg-emerald-50 text-emerald-700",
};

export function ClientStatusBadge({ status }: { status: ClientStatus }) {
  return (
    <Badge variant="outline" className={cn("font-medium", STATUS_STYLES[status])}>
      {CLIENT_STATUS_LABELS[status]}
    </Badge>
  );
}
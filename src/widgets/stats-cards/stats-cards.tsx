import {
  BriefcaseBusiness,
  CheckCircle2,
  UserPlus,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { type ClientStats } from "@/entities/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StatCardConfig {
  title: string;
  value: number;
  icon: LucideIcon;
  iconClassName: string;
}

export function StatsCards({ stats }: { stats: ClientStats }) {
  const cards: StatCardConfig[] = [
    {
      title: "Всего клиентов",
      value: stats.total,
      icon: Users,
      iconClassName: "text-muted-foreground",
    },
    {
      title: "Новые",
      value: stats.new,
      icon: UserPlus,
      iconClassName: "text-blue-600",
    },
    {
      title: "В работе",
      value: stats.inProgress,
      icon: BriefcaseBusiness,
      iconClassName: "text-amber-600",
    },
    {
      title: "Закрытые",
      value: stats.closed,
      icon: CheckCircle2,
      iconClassName: "text-emerald-600",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {card.title}
            </CardTitle>
            <card.icon className={`size-4 ${card.iconClassName}`} />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold tabular-nums">{card.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
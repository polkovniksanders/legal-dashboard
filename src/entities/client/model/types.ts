export enum ClientStatus {
  NEW = "new",
  IN_PROGRESS = "in_progress",
  CLOSED = "closed",
}

export const CLIENT_STATUS_LABELS: Record<ClientStatus, string> = {
  [ClientStatus.NEW]: "Новый",
  [ClientStatus.IN_PROGRESS]: "В работе",
  [ClientStatus.CLOSED]: "Закрыт",
};

export interface Client {
  id: string;
  name: string;
  phone: string;
  status: ClientStatus;
  createdAt: string;
  updatedAt: string;
}

/** Строка таблицы `clients` в Supabase (snake_case). */
export interface ClientRow {
  id: string;
  name: string;
  phone: string;
  status: ClientStatus;
  created_at: string;
  updated_at: string;
}

export interface ClientStats {
  total: number;
  new: number;
  inProgress: number;
  closed: number;
}

export function mapClientRow(row: ClientRow): Client {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function computeClientStats(clients: Client[]): ClientStats {
  return {
    total: clients.length,
    new: clients.filter((c) => c.status === ClientStatus.NEW).length,
    inProgress: clients.filter((c) => c.status === ClientStatus.IN_PROGRESS)
      .length,
    closed: clients.filter((c) => c.status === ClientStatus.CLOSED).length,
  };
}

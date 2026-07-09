"use client";

import { useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from "@tanstack/react-table";
import { ChevronLeft, ChevronRight, Search, UsersRound } from "lucide-react";

import { CLIENT_STATUS_LABELS, type Client } from "@/entities/client";
import { AddClientDialog } from "@/features/clients/ui/add-client-dialog";
import { DeleteClientAlert } from "@/features/clients/ui/delete-client-alert";
import { EditClientDialog } from "@/features/clients/ui/edit-client-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { getColumns } from "./columns";

const PAGE_SIZE = 10;

export function ClientsTable({ clients }: { clients: Client[] }) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [deletingClient, setDeletingClient] = useState<Client | null>(null);

  const columns = useMemo(
    () =>
      getColumns({
        onEdit: setEditingClient,
        onDelete: setDeletingClient,
      }),
    [],
  );

  const table = useReactTable({
    data: clients,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: (row, _columnId, filterValue: string) => {
      const query = filterValue.toLowerCase();
      const { name, phone, status } = row.original;
      return (
        name.toLowerCase().includes(query) ||
        phone.toLowerCase().includes(query) ||
        CLIENT_STATUS_LABELS[status].toLowerCase().includes(query)
      );
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: PAGE_SIZE } },
  });

  const filteredCount = table.getFilteredRowModel().rows.length;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>Клиенты</CardTitle>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={globalFilter}
              onChange={(event) => setGlobalFilter(event.target.value)}
              placeholder="Поиск по имени, телефону, статусу…"
              className="w-full pl-8 sm:w-72"
            />
          </div>
          <AddClientDialog />
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-40">
                    <div className="flex flex-col items-center justify-center gap-2 text-center">
                      <UsersRound className="size-8 text-muted-foreground" />
                      <p className="font-medium">
                        {globalFilter
                          ? "Ничего не найдено"
                          : "Клиентов пока нет"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {globalFilter
                          ? "Попробуйте изменить поисковый запрос"
                          : "Добавьте первого клиента, чтобы начать работу"}
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-between pt-4">
          <p className="text-sm text-muted-foreground">
            Всего записей: {filteredCount}
          </p>
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted-foreground">
              Стр. {table.getState().pagination.pageIndex + 1} из{" "}
              {Math.max(table.getPageCount(), 1)}
            </p>
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <span className="sr-only">Предыдущая страница</span>
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-8"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <span className="sr-only">Следующая страница</span>
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </CardContent>
      <EditClientDialog
        client={editingClient}
        onClose={() => setEditingClient(null)}
      />
      <DeleteClientAlert
        client={deletingClient}
        onClose={() => setDeletingClient(null)}
      />
    </Card>
  );
}
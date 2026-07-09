"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { type Client } from "@/entities/client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { deleteClientAction } from "../actions";

interface DeleteClientAlertProps {
  client: Client | null;
  onClose: () => void;
}

export function DeleteClientAlert({ client, onClose }: DeleteClientAlertProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!client) return;
    startTransition(async () => {
      const result = await deleteClientAction(client.id);
      if (result.success) {
        toast.success("Клиент удалён");
        onClose();
      } else {
        toast.error(result.error);
      }
    });
  }

  return (
    <AlertDialog
      open={client !== null}
      onOpenChange={(open) => !open && onClose()}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Удалить клиента?</AlertDialogTitle>
          <AlertDialogDescription>
            Клиент «{client?.name}» будет удалён без возможности
            восстановления.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Отмена</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={handleDelete}
            disabled={isPending}
          >
            {isPending ? "Удаление…" : "Удалить"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
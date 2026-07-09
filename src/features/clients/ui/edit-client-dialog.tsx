"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { type Client, type ClientFormValues } from "@/entities/client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { updateClientAction } from "../actions";
import { ClientForm } from "./client-form";

interface EditClientDialogProps {
  client: Client | null;
  onClose: () => void;
}

export function EditClientDialog({ client, onClose }: EditClientDialogProps) {
  const [isPending, startTransition] = useTransition();

  function handleSubmit(values: ClientFormValues) {
    if (!client) return;
    startTransition(async () => {
      const result = await updateClientAction(client.id, values);
      if (result.success) {
        toast.success("Изменения сохранены");
        onClose();
      } else {
        toast.error(result.error);
      }
    });
  }

  return (
    <Dialog open={client !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Редактировать клиента</DialogTitle>
          <DialogDescription>
            Измените данные клиента и сохраните.
          </DialogDescription>
        </DialogHeader>
        {client && (
          <ClientForm
            key={client.id}
            defaultValues={{
              name: client.name,
              phone: client.phone,
              status: client.status,
            }}
            submitLabel="Сохранить"
            isPending={isPending}
            onSubmit={handleSubmit}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

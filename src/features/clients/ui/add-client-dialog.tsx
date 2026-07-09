"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import { type ClientFormValues } from "@/entities/client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { createClientAction } from "../actions";
import { ClientForm } from "./client-form";

export function AddClientDialog() {
  const [open, setOpen] = useState(false);

  const [isPending, startTransition] = useTransition();

  function handleSubmit(values: ClientFormValues) {
    startTransition(async () => {
      const result = await createClientAction(values);
      if (result.success) {
        toast.success("Клиент добавлен");
        setOpen(false);
      } else {
        toast.error(result.error);
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>
        <Plus className="size-4" />
        Добавить клиента
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Новый клиент</DialogTitle>
          <DialogDescription>
            Заполните данные клиента. Статус по умолчанию — «Новый».
          </DialogDescription>
        </DialogHeader>
        <ClientForm
          submitLabel="Добавить"
          isPending={isPending}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  );
}
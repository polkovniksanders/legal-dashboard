import { z } from "zod";

import { ClientStatus } from "./types";

const PHONE_REGEX = /^\+?[\d\s\-()]{7,20}$/;

export const clientFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Имя обязательно")
    .max(100, "Имя не должно превышать 100 символов"),
  phone: z
    .string()
    .trim()
    .min(1, "Телефон обязателен")
    .regex(PHONE_REGEX, "Некорректный формат телефона"),
  status: z.enum(ClientStatus, { error: "Выберите статус" }),
});

export type ClientFormValues = z.infer<typeof clientFormSchema>;
import { z } from "zod";

export const createEventSchema = z.strictObject({
  title: z.string().trim().min(1).max(200),
  startsAt: z.iso.datetime(),
  capacity: z.number().int().positive(),
});

export type CreateEventInput = z.infer<typeof createEventSchema>;

export const updateEventSchema = createEventSchema.partial();

export type UpdateEventInput = z.infer<typeof updateEventSchema>;

export const eventIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type EventIdParams = z.infer<typeof eventIdSchema>;

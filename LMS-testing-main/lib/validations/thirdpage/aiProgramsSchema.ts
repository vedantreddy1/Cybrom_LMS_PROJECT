import { z } from "zod";

export const subtitleSchema = z.object({
  subtitle: z.string().min(1, "Subtitle is required"),
});

export const cardSchema = z.object({
  title: z.string().min(1, "Card title is required"),
  subtitles: z.array(subtitleSchema).min(1, "At least one subtitle is required"),
});

export const aiProgramsFormSchema = z.object({
  cards: z.array(cardSchema).min(1, "At least one card is required"),
});

export type AIProgramsFormData = z.infer<typeof aiProgramsFormSchema>;

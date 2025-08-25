import z from 'zod';

export const handleFileSchema = z.object({
  description: z.string(),
  title: z.string(),
});

export type HandleFIleDTO = z.infer<typeof handleFileSchema>;

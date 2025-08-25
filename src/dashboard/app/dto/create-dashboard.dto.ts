import z from 'zod';

export const createDashboardSchema = z.object({
  name: z.string(),
  description: z.string(),
  allowPublicAccess: z.stringbool(),
  message: z.string(),
});

export type CreateDashboardDTO = z.infer<typeof createDashboardSchema>;

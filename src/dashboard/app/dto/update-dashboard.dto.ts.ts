import z from 'zod';

export const updateDashboardSchema = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  allowPublicAccess: z.stringbool().optional(),
  status: z.string().optional(),
});

export type UpdateDashboardDTO = z.infer<typeof updateDashboardSchema>;

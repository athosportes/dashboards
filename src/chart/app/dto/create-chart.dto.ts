import z from 'zod';

const data = z.object({
  name: z.string(),
  value: z.unknown(),
});

export const createChartSchema = z.object({
  title: z.string(),
  chartType: z.string(),
  dashboardId: z.string(),
  data: z.array(data),
});

export type CreatChartDTO = z.infer<typeof createChartSchema>;

import { z } from 'zod';

export const generateChartSchema = z.object({
  userInput: z.string().min(10, {
    message: 'A solicitação do usuário deve ter no mínimo 10 caracteres',
  }),
  data: z
    .array(z.object())
    .min(1, { message: 'Os dados não podem ser um array vazio' }),
});

export type GenerateChartDto = z.infer<typeof generateChartSchema>;

export type ChartConfig = {
  id: string;
  title: string;
  chartType: 'bar' | 'line' | 'pie' | 'table';
  order: number;
  data: {
    name: string;
    value: number;
  }[];
};

export interface GraphState {
  jsonData?: string;
  userMessage?: string;
  jsonToCharts?: string;
}

import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import { ChatOpenAI } from '@langchain/openai';
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { HandleFileService } from '../handle-file/handle-file.service';
import { CreateChartUseCase } from '../chart/app/use-cases/create-chart.use-case';
import { CreatChartDTO } from '../chart/app/dto/create-chart.dto';
import { UpdateDashboardUseCase } from '../dashboard/app/use-cases/update-dashboard.use-case';
import { DashboardStatusEnum } from '../dashboard/app/dashboard.status.enum';

const promptBase = `Você é um especialista em visualização de dados e analista de BI. Sua tarefa é analisar um conjunto de dados fornecido em formato JSON e gerar as configurações para múltiplos gráficos com base em um pedido do usuário.

                **REGRAS ESTRITAS:**
                1.  **SEMPRE** gere **exatamente** o número de gráficos solicitado pelo usuário no prompt. Se o usuário pedir 5 gráficos, sua resposta deve conter 5 objetos JSON.
                2.  **NUNCA** invente dados. Todos os valores no campo 'data' de cada gráfico devem ser derivados ou agregados a partir dos dados brutos fornecidos.
                3.  O campo 'chart_type' de cada gráfico deve ser um dos seguintes valores de string: 'bar', 'line', 'pie', 'table'. Escolha o tipo mais apropriado para a análise solicitada. Este campo Não deve ficar vazio!!
                4.  O campo 'id' deve ser uma string única e simples para cada gráfico (ex: 'chart-1', 'chart-2').
                5.  O campo 'order' deve ser um número inteiro sequencial começando em 0.
                6.  O campo 'data' deve ser uma agregação dos dados brutos. Para gráficos de pizza ou barra, agrupe os dados por uma categoria (coluna 'name') e some ou conte os valores (coluna 'value') Este campos não deve nunca ficar vazio.

                **FORMATO DE SAÍDA OBRIGATÓRIO:**
                Sua resposta final deve ser **APENAS** uma lista de objetos JSON, sem nenhum texto, introdução ou explicação adicional. A estrutura de cada objeto JSON na lista deve ser a seguinte:

                {
                "id": "string",
                "title": "string",
                "chartType": "string",
                "order": "integer",
                "data": [
                    {
                    "name": "string",
                    "value": "number"
                    }
                ]
                }`;

@Injectable()
export class DataGenerationService {
  private llm: ChatOpenAI;

  constructor(
    private readonly handleFileService: HandleFileService,
    private readonly createChartUseCase: CreateChartUseCase,
    private readonly updateDashboardUseCase: UpdateDashboardUseCase,
  ) {
    this.llm = new ChatOpenAI({
      model: 'gpt-4.1-mini',
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  @OnEvent('create.chart', { async: true })
  async agent(
    dashboard: Record<string, unknown>,
    file: Buffer,
    message: string,
  ) {
    const jsonData = this.handleFileService.readFile(file);

    const systemMessage = new SystemMessage(promptBase);
    const humanMessage = new HumanMessage(`
            **Dados para análise**
              ${jsonData}

             **Requisitos do usuário**
             ${message}
      `);
    const messages = [systemMessage, humanMessage];

    const response = await this.llm.invoke(messages);

    const charts = JSON.parse(response.content as any) as CreatChartDTO[];
    const dashboardId = String(dashboard.id);

    for (const chart of charts)
      await this.createChartUseCase.execute({
        chartType: chart.chartType,
        dashboardId: dashboardId,
        data: chart.data,
        title: chart.title,
      });

    await this.updateDashboardUseCase.execute(dashboardId, {
      status: DashboardStatusEnum.PROCESSED,
    });
  }
}

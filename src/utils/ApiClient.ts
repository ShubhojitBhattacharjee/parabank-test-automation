import { APIRequestContext } from '@playwright/test';

export class ApiClient {
  private request: APIRequestContext;
  private baseURL: string = 'https://parabank.parasoft.com/parabank/services/bank';

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async findTransactionsByAmount(accountId: string, amount: string): Promise<any> {
    const response = await this.request.get(
      `${this.baseURL}/accounts/${accountId}/transactions/amount/${amount}`
    );
    return await response.json();
  }
}
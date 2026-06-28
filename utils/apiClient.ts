import { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(private request: APIRequestContext, private baseUrl: string) {}

  async get(path: string, options = {}): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}${path}`, options);
  }

  async post(path: string, data: unknown): Promise<APIResponse> {
    return this.request.post(`${this.baseUrl}${path}`, {
      data,
    });
  }
}

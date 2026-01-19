import { httpJson } from './http';

export interface Category {
  id: number;
  name: string;
  description?: string;
}

export async function getCategories(): Promise<Category[]> {
  // Backend implementation uses /api/v1/categories (see desafio/README.md).
  return await httpJson<Category[]>('/api/v1/categories');
}


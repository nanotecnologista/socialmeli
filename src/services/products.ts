import { httpJson } from './http';

export interface CreatedProduct {
  id: number;
  name: string;
  description?: string;
  price: number;
  categoryId: number;
  categoryName?: string;
  userId?: number;
  userName?: string;
  brand?: string;
  color?: string;
  notes?: string;
}

export interface Paged<T> {
  content?: T[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
}

export interface MyProduct {
  id: number;
  name: string;
  price: number;
}

export async function createProduct(
  authUserId: number,
  body: {
    name: string;
    description: string;
    price: number;
    categoryId: number;
    brand?: string;
    color?: string;
    notes?: string;
  },
): Promise<CreatedProduct> {
  return await httpJson<CreatedProduct>('/products', { method: 'POST', body, userId: authUserId });
}

export async function getMyProducts(): Promise<MyProduct[]> {
  return await httpJson<MyProduct[]>('/products/me');
}

export async function getMyProductsList(opts?: { page?: number; size?: number; sort?: string }): Promise<Paged<MyProduct>> {
  const qs = new URLSearchParams();
  qs.set('page', String(opts?.page ?? 0));
  qs.set('size', String(opts?.size ?? 10));
  if (opts?.sort) qs.set('sort', opts.sort);
  return await httpJson<Paged<MyProduct>>(`/products/me/list?${qs.toString()}`);
}


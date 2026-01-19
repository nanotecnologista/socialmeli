import { httpJson } from './http';

export interface TimelinePost {
  userId: number;
  postId: string;
  date: string; // dd-MM-yyyy
  product: {
    productId: number;
    productName: string;
    type?: string;
    brand?: string;
    color?: string;
    notes?: string;
  };
  category?: number;
  price: number;
  hasPromo?: boolean;
  discount?: number;
}

export interface TimelineResponse {
  userId: number;
  posts: TimelinePost[];
}

export interface PromoListResponse {
  userId: number;
  userName?: string;
  posts: TimelinePost[];
}

export interface PostsCountResponse {
  user_id: number;
  user_name?: string;
  posts_count: number;
}

export async function getTimeline(userId: number, opts?: { order?: 'date_asc' | 'date_desc' }): Promise<TimelineResponse> {
  const qs = new URLSearchParams();
  if (opts?.order) qs.set('order', opts.order);
  const suffix = qs.toString() ? `?${qs.toString()}` : '';
  return await httpJson<TimelineResponse>(`/products/followed/${userId}/list${suffix}`);
}

export async function getPromos(userId: number): Promise<PromoListResponse> {
  return await httpJson<PromoListResponse>(`/products/promo-pub/list?user_id=${userId}`);
}

export async function publish(body: unknown, authUserId: number): Promise<void> {
  await httpJson<void>('/products/publish', { method: 'POST', body, userId: authUserId });
}

export async function publishPromo(body: unknown, authUserId: number): Promise<void> {
  await httpJson<void>('/products/promo-pub', { method: 'POST', body, userId: authUserId });
}

export async function getPostsCount(userId: number): Promise<PostsCountResponse> {
  return await httpJson<PostsCountResponse>(`/products/posts/count?user_id=${userId}`);
}


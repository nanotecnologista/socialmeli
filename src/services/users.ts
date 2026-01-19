import type { AuthUser } from '@/types';
import { httpJson } from './http';

function normalizeRoles(raw: unknown): AuthUser['roles'] {
  const arr = Array.isArray(raw) ? (raw as unknown[]) : [];
  const normalized = arr
    .map(r => String(r).toUpperCase())
    .map(r => (r === 'BUYER' ? 'CUSTOMER' : r))
    .filter(r => r === 'CUSTOMER' || r === 'SELLER') as AuthUser['roles'];
  return normalized.length ? normalized : ['CUSTOMER'];
}

export interface MeResponseApi {
  userId: number;
  name: string;
  nickname: string;
  email: string;
  roles: string[];
  followersCount: number;
  followingCount: number;
}

export async function getMe(): Promise<AuthUser> {
  const resp = await httpJson<MeResponseApi>('/users/me');
  return {
    id: resp.userId,
    name: resp.name,
    nickname: resp.nickname,
    email: resp.email,
    roles: normalizeRoles(resp.roles),
    followersCount: resp.followersCount,
    followingCount: resp.followingCount,
  };
}

export interface Paged<T> {
  content?: T[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
}

export interface FollowUserRef {
  userId: number;
  userName: string;
}

export interface FollowListResponse {
  userId: number;
  userName: string;
  followers?: FollowUserRef[];
  followed?: FollowUserRef[];
  page?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
}

export async function getFollowersList(
  userId: number,
  opts?: { order?: 'name_asc' | 'name_desc' },
): Promise<FollowListResponse> {
  const qs = new URLSearchParams();
  if (opts?.order) qs.set('order', opts.order);
  const suffix = qs.toString() ? `?${qs.toString()}` : '';
  return await httpJson<FollowListResponse>(`/users/${userId}/followers/list${suffix}`);
}

export async function getFollowedList(
  userId: number,
  opts?: { order?: 'name_asc' | 'name_desc' },
): Promise<FollowListResponse> {
  const qs = new URLSearchParams();
  if (opts?.order) qs.set('order', opts.order);
  const suffix = qs.toString() ? `?${qs.toString()}` : '';
  return await httpJson<FollowListResponse>(`/users/${userId}/followed/list${suffix}`);
}

export async function followUser(userId: number, userIdToFollow: number, authUserId: number): Promise<void> {
  await httpJson<void>(`/users/${userId}/follow/${userIdToFollow}`, { method: 'POST', userId: authUserId });
}

export async function unfollowUser(userId: number, userIdToUnfollow: number, authUserId: number): Promise<void> {
  await httpJson<void>(`/users/${userId}/unfollow/${userIdToUnfollow}`, { method: 'POST', userId: authUserId });
}

export interface ActivateSellerResponse {
  id: number;
  name?: string;
  nickname?: string;
  roles?: string[];
}

export async function activateSeller(userIdToActivate: number, authUserId: number): Promise<ActivateSellerResponse> {
  return await httpJson<ActivateSellerResponse>(`/users/${userIdToActivate}/activate-seller`, {
    method: 'POST',
    userId: authUserId,
  });
}

export interface DiscoverSellersResponse {
  total: number;
  page: number;
  size: number;
  sellers: {
    user_id: number;
    user_name: string;
    followers_count: number;
  }[];
}

export const getSellersToDiscover = async (
  excludeFollowedByUserId: number,
  opts?: { page?: number; size?: number },
): Promise<DiscoverSellersResponse> => {
  const qs = new URLSearchParams();
  qs.set('exclude_followed_by', String(excludeFollowedByUserId));
  qs.set('page', String(opts?.page ?? 0));
  qs.set('size', String(opts?.size ?? 10));
  return await httpJson<DiscoverSellersResponse>(`/users/sellers?${qs.toString()}`);
};

export interface SellerProfileResponse {
  userId: number;
  name: string;
  userName: string;
  followersCount: number;
  followingCount: number;
  totalPosts: number;
  activePostsCount: number;
  page: number;
  size: number;
  posts: {
    user_id: number;
    post_id: string;
    date: string;
    product: {
      product_id: number;
      product_name: string;
      type?: string;
      brand?: string;
      color?: string;
      notes?: string;
    };
    category?: number;
    price: number;
    has_promo?: boolean;
    discount?: number;
  }[];
}

export const getSellerProfile = async (
  sellerId: number,
  opts?: { page?: number; size?: number },
): Promise<SellerProfileResponse> => {
  const qs = new URLSearchParams();
  qs.set('page', String(opts?.page ?? 0));
  qs.set('size', String(opts?.size ?? 10));
  const suffix = qs.toString() ? `?${qs.toString()}` : '';
  return await httpJson<SellerProfileResponse>(`/users/sellers/${sellerId}${suffix}`);
};


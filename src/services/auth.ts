import type { AuthUser } from '@/types';
import { httpJson } from './http';

type LoginResponseApi =
  | {
      userId: number;
      name?: string;
      nickname?: string;
      email?: string;
      roles?: string[];
      followersCount?: number;
      followingCount?: number;
    }
  | {
      id: number;
      name?: string;
      nickname?: string;
      email?: string;
      roles?: string[];
      followersCount?: number;
      followingCount?: number;
    };

type RegisterResponseApi = {
  userId: number;
  name?: string;
  nickname: string;
  email: string;
  roles: string[];
  followersCount?: number;
  followingCount?: number;
};

function normalizeRoles(roles: string[] | undefined): AuthUser['roles'] {
  const raw = (roles ?? []).filter(Boolean);
  const normalized = raw
    .map(r => r.toUpperCase())
    .map(r => (r === 'BUYER' ? 'CUSTOMER' : r))
    .filter(r => r === 'CUSTOMER' || r === 'SELLER') as AuthUser['roles'];
  return normalized.length ? normalized : ['CUSTOMER'];
}

export async function login(loginValue: string, password: string): Promise<AuthUser> {
  const resp = await httpJson<LoginResponseApi>('/auth/login', {
    method: 'POST',
    body: { login: loginValue, password },
  });

  // Swagger says LoginResponse is only { userId }, but we accept richer responses if backend returns them.
  const userId = (resp as any).userId ?? (resp as any).id;
  return {
    id: Number(userId),
    name: (resp as any).name,
    nickname: (resp as any).nickname ?? (resp as any).name ?? loginValue,
    email: (resp as any).email,
    roles: normalizeRoles((resp as any).roles),
    followersCount: (resp as any).followersCount,
    followingCount: (resp as any).followingCount,
  };
}

export async function register(name: string, nickname: string, email: string, password: string): Promise<AuthUser> {
  const resp = await httpJson<RegisterResponseApi>('/auth/register', {
    method: 'POST',
    body: { name, nickname, email, password },
  });

  return {
    id: resp.userId,
    name: resp.name ?? name,
    nickname: resp.nickname,
    email: resp.email,
    roles: normalizeRoles(resp.roles),
    followersCount: resp.followersCount,
    followingCount: resp.followingCount,
  };
}


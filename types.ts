
export type ViewState =
  | 'dashboard'
  | 'feed'
  | 'network'
  | 'discover_sellers'
  | 'create'
  | 'promotions'
  | 'settings'
  | 'login'
  | 'signup'
  | 'product_detail'
  | 'profile';

export type Role = 'CUSTOMER' | 'SELLER';

export interface AuthUser {
  id: number;
  name?: string;
  nickname: string;
  email?: string;
  roles: Role[];
  followersCount?: number;
  followingCount?: number;
}

export interface User {
  id: number;
  nickname: string;
  email?: string;
  roles: Role[];
  avatar?: string;
  bio?: string;
  followers?: number;
  following?: number;
}

export interface Activity {
  id: string;
  type: 'post' | 'follow' | 'like';
  title: string;
  description: string;
  timestamp: string;
  icon: string;
  color: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  promoLabel?: string;
  date: string;
  seller: string;
  isVerified: boolean;
  imageIcon: string;
  description?: string;
}

export interface NetworkUser {
  id: number;
  name: string;
  role?: string;
  avatar?: string;
  isFollowing: boolean;
  isSeller: boolean;
}

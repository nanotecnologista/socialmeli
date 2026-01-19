
export type ViewState = 'dashboard' | 'feed' | 'network' | 'create' | 'promotions' | 'settings' | 'login' | 'signup' | 'product_detail' | 'profile';

export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
  isSeller: boolean;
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
  id: string;
  name: string;
  role: string;
  avatar: string;
  isFollowing: boolean;
  isSeller: boolean;
}

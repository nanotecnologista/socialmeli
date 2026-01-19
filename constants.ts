
import { Activity, Product, NetworkUser, User } from './types';

export const CURRENT_USER: User = {
  id: 'User_882',
  name: 'Alex Johnson',
  role: 'Vendedor Profissional',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCIpE9yLJmOlDweyTjfwvDovVoNwAxCyXqNy430uphBMMinIgCIGWzFmLs9h1rIeTbeH3QdI7doU4wFZmzd-HP7n0QCVABgg5f-8GKflDztGV0PudBQnPoP9Mzu_DMrt50QA2ReeV_HFzs7Azjaz1elYJsdI7CgGoVodky0wz2ATlT_D1VA_qxabu-OJGWqd1qfp0w4P14MAZ80gxi_Qv0R9PCghyumok8UP8dwRcu6dRNI7FlFCfjKja7cqT2UVIN9hX3v9TXTZ10',
  isSeller: false,
  followers: 1250,
  following: 850
};

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Samsung Galaxy S23 Ultra - 512GB Phantom Black',
    category: 'Eletrônicos',
    price: 4500,
    originalPrice: 5299,
    promoLabel: 'Oferta Especial',
    date: '12/05/2024',
    seller: 'Mateo Fernandes',
    isVerified: true,
    imageIcon: 'devices',
    description: 'Smartphone topo de linha com câmera de 200MP e caneta S-Pen integrada.'
  },
  {
    id: 'p2',
    name: 'Sony WH-1000XM5 Noise Cancelling',
    category: 'Áudio',
    price: 1800,
    originalPrice: 2100,
    promoLabel: 'Queima de Estoque',
    date: '11/05/2024',
    seller: 'Tech Deals Official',
    isVerified: true,
    imageIcon: 'headphones',
    description: 'Fone de ouvido com cancelamento de ruído líder da indústria e áudio excepcional.'
  },
  {
    id: 'p3',
    name: 'Teclado Mecânico RGB - Switches Red',
    category: 'Informática',
    price: 450,
    date: '10/05/2024',
    seller: 'Tech Deals Official',
    isVerified: true,
    imageIcon: 'keyboard',
    description: 'Teclado mecânico com switches lineares e iluminação RGB customizável.'
  }
];

// Added PROMOTIONS constant to fix the error in PromotionsView.tsx
export const PROMOTIONS: Product[] = [
  {
    id: 'promo-1',
    name: 'Samsung Galaxy S23 Ultra',
    category: 'Eletrônicos',
    price: 4500,
    originalPrice: 5299,
    promoLabel: 'Oferta Especial',
    date: '12/05/2024',
    seller: 'Mateo Fernandes',
    isVerified: true,
    imageIcon: 'devices',
    description: 'Desconto exclusivo de lançamento para membros premium da rede SocialMeli.'
  },
  {
    id: 'promo-2',
    name: 'Sony WH-1000XM5',
    category: 'Áudio',
    price: 1800,
    originalPrice: 2100,
    promoLabel: 'Queima de Estoque',
    date: '11/05/2024',
    seller: 'Tech Deals Official',
    isVerified: true,
    imageIcon: 'headphones',
    description: 'Últimas unidades com o melhor preço do mercado garantido.'
  }
];

export const NETWORK_USERS: NetworkUser[] = [
  {
    id: '#982341',
    name: 'Mateo Fernandes',
    role: 'Vendedor Profissional',
    avatar: '',
    isFollowing: true,
    isSeller: true
  },
  {
    id: '#774321',
    name: 'Sarah Johnson',
    role: 'Compradora Frequente',
    avatar: '',
    isFollowing: false,
    isSeller: false
  },
  {
    id: '#110293',
    name: 'Tech Deals Official',
    role: 'Loja Verificada',
    avatar: '',
    isFollowing: true,
    isSeller: true
  }
];

export type MenuItem = {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  image: string;
  category: 'hot' | 'cold' | 'specialty' | 'desserts';
  sizes: { label: string; priceModifier: number }[];
  milkOptions?: string[];
  isPopular?: boolean;
  isSignature?: boolean;
};

export type Order = {
  id: string;
  items: { productId: string; name: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  type: 'pickup' | 'delivery';
  createdAt: string;
};

export type Reward = {
  id: string;
  title: string;
  titleAr: string;
  points: number;
  description: string;
  image: string;
};

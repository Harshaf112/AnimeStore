export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'sketch' | 'clothing';
  type?: 't-shirt' | 'pants' | 'hoodie' | 'character-sketch' | 'scene-sketch';
  description: string;
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
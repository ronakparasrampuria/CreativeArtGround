export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  tags: string[];
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
  customizable: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  customNote?: string;
}

export interface CustomOrderForm {
  name: string;
  email: string;
  phone: string;
  productType: string;
  description: string;
  referenceImage?: string;
  budget: string;
  deadline: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  product?: string;
  date: string;
  avatar: string;
}

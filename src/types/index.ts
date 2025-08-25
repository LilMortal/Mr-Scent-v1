export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  image: string;
  images: string[];
  category: 'perfume' | 'attar' | 'oud';
  basePrice: number;
  inStock: boolean;
  featured: boolean;
  rating: number;
  reviews: number;
}

export interface FragranceType {
  id: string;
  name: string;
  description: string;
  priceMultiplier: number;
}

export interface ProductSize {
  id: string;
  size: string;
  priceMultiplier: number;
}

export interface CartItem {
  productId: string;
  product: Product;
  fragranceType: FragranceType;
  size: ProductSize;
  quantity: number;
  price: number;
}

export interface CheckoutForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
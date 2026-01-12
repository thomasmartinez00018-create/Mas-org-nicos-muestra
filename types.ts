
export type Category = 'frutas' | 'verduras' | 'almacen' | 'lacteos';

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: Category;
  image: string;
  description: string;
  isSeasonal?: boolean;
  inStock?: boolean; // Nueva propiedad para manejo de inventario
}

export interface BolsonConfig {
  id: 'chico' | 'mediano' | 'grande';
  name: string;
  price: number;
  itemLimit: number;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ShippingZone {
  id: string;
  name: string;
  cost: number;
  days: string[];
}

export type DeliveryMethod = 'envio' | 'retiro';

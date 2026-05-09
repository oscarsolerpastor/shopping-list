export interface Product {
  id: string;
  name: string;
  purchased: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductInput {
  name: string;
  purchased?: boolean;
}

export interface Suggestion {
  name: string;
  category: string;
}

export type ProductRow = {
  id: string;
  name: string;
  purchased: boolean;
  created_at: string;
  updated_at: string;
};
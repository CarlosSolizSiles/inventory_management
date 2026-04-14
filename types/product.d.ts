export interface Product {
  id?: {
    table: string;
    key: {
      String: string;
    };
  };
  name: string;
  brand: string;
  model: string;
  originalPrice: number;
  salePrice: number;
  cardPrice: number;
  stock: number;
}

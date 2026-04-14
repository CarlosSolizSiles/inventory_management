import { invoke } from "@tauri-apps/api/core";
import { Product } from "@/types/product";

export const api = {
  getProducts: () => {
    return invoke<Product[]>("get_products");
  },

  createProduct: (product: Product) => {
    console.log(product);

    invoke("create_product", {
      product: {
        ...product,
        stock: Number(product.stock),
        originalPrice: Number(product.originalPrice),
        salePrice: Number(product.salePrice),
        cardPrice: Number(product.cardPrice),
      },
    });
  },

  updateProduct: (id: string, product: Product) =>
    invoke("update_product", { id, product }),

  deleteProduct: (id: string) => invoke("delete_product", { id }),

  initDB: () => {
    invoke("init_db");
  },

  checkDB: () => invoke<boolean>("check_db_connection"),
};

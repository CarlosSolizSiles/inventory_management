"use client";

// import { useEffect, useState } from "react";
// import { api } from "@/lib/tauri";
// import ProductTable from "@/components/ProductTable";
// import ProductForm from "@/components/ProductForm";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  // const [products, setProducts] = useState([]);
  // const [editing, setEditing] = useState(null);

  // const load = async () => {
  //   const data = await api.getProducts();
  //   setProducts(data);
  // };

  // useEffect(() => {
  //   load();
  // }, []);

  // const save = async (p: any) => {
  //   if (p.id) {
  //     await api.updateProduct(p.id.id, p);
  //   } else {
  //     await api.createProduct(p);
  //   }
  //   load();
  // };

  // const remove = async (p: string) => {
  //   if (confirm("Eliminar producto?")) {
  //     await api.deleteProduct(p);
  //     load();
  //   }
  // };

  return (
    <div className="p-6">
      <AnimatePresence mode="wait">
        <motion.div
          // key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mx-auto max-w-5xl"
        >
          <h1 className="text-2xl font-semibold tracking-tight bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            active
          </h1>

          <p className="text-muted-foreground mt-2">Contenido de active</p>
        </motion.div>
      </AnimatePresence>
      {/* <button onClick={api.initDB} className="bg-blue-600 text-white p-2">
        Inicializar sistema
      </button>
      
      <ProductForm onSave={save} product={editing} />
      <ProductTable products={products} onDelete={remove} onEdit={setEditing} /> */}
    </div>
  );
}

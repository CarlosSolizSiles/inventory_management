"use client";

import { Product } from "@/types/product";

export default function ProductTable({ products, onDelete, onEdit }: any) {
  return (
    <table className="w-full border">
      <thead className="bg-blue-600 text-white">
        <tr>
          <th>Nombre</th>
          <th>Marca</th>
          <th>Modelo</th>
          <th>Stock</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {products.map((p: Product) => {
          return (
            <tr key={p.id?.key.String}>
              <td>{p.name}</td>
              <td>{p.brand}</td>
              <td>{p.model}</td>
              <td>{p.stock}</td>

              <td className="flex gap-2">
                <button onClick={() => onEdit(p)}>Editar</button>
                <button onClick={() => onDelete(p.id?.key.String)}>
                  Eliminar
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

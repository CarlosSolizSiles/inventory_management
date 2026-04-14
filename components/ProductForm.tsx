"use client";

import { useState } from "react";

export default function ProductForm({ onSave, product }: any) {
  const [form, setForm] = useState(product || {});

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-4 border rounded">
      <input name="name" placeholder="Nombre" onChange={handleChange} />
      <input name="brand" placeholder="Marca" onChange={handleChange} />
      <input name="model" placeholder="Modelo" onChange={handleChange} />

      <input name="originalPrice" type="number" onChange={handleChange} />
      <input name="salePrice" type="number" onChange={handleChange} />
      <input name="cardPrice" type="number" onChange={handleChange} />
      <input name="stock" type="number" onChange={handleChange} />

      <button onClick={() => onSave(form)}>Guardar</button>
    </div>
  );
}

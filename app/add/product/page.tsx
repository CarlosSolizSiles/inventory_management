"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Schema
const productSchema = z.object({
  id: z
    .string()
    .regex(/^[A-Za-z]{3}[0-9]{5}$/, "Formato requerido: XXXNNNNN (ABC12345)"),
  nombre: z.string().min(2, "Nombre requerido"),
  categoria: z.string().min(1, "Categoría requerida"),
  marca: z.string().optional(),
  proveedor: z.string().optional(),
  stock: z.coerce.number().min(0),
  stockMinimo: z.coerce.number().min(0),
  precio: z.coerce.number().min(0),
  descripcion: z.string().optional(),
});

export type ProductFormValues = z.infer<typeof productSchema>;

export default function AddProduct() {
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      id: "",
      nombre: "",
      categoria: "",
      marca: "",
      proveedor: "",
      stock: 0,
      stockMinimo: 0,
      precio: 0,
      descripcion: "",
    },
  });

  const onSubmit = (data: ProductFormValues) => {
    console.log(data);
  };

  return (
    <div className="p-6">
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mx-auto max-w-5xl"
        >
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Añadir Producto
            </h1>

            <p className="text-muted-foreground mt-2">
              Completa la información del producto ortopédico
            </p>
          </div>

          <Card className="rounded-2xl shadow-sm">
            <CardHeader>
              <CardTitle>Información del Producto</CardTitle>
            </CardHeader>

            <CardContent>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {/* ID */}
                <div className="space-y-2">
                  <Label>ID Producto</Label>
                  <Input placeholder="ABC12345" {...form.register("id")} />
                  {form.formState.errors.id && (
                    <p className="text-sm text-red-500">
                      {form.formState.errors.id.message}
                    </p>
                  )}
                </div>

                {/* Nombre */}
                <div className="space-y-2">
                  <Label>Nombre</Label>
                  <Input
                    placeholder="Silla de ruedas plegable"
                    {...form.register("nombre")}
                  />
                  {form.formState.errors.nombre && (
                    <p className="text-sm text-red-500">
                      {form.formState.errors.nombre.message}
                    </p>
                  )}
                </div>

                {/* Categoría */}
                <div className="space-y-2">
                  <Label>Categoría</Label>
                  <Select
                    onValueChange={(value) => form.setValue("categoria", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sillas">Sillas de ruedas</SelectItem>
                      <SelectItem value="muletas">Muletas</SelectItem>
                      <SelectItem value="ortesis">Ortesis</SelectItem>
                      <SelectItem value="protesis">Prótesis</SelectItem>
                      <SelectItem value="fajas">Fajas</SelectItem>
                      <SelectItem value="plantillas">Plantillas</SelectItem>
                    </SelectContent>
                  </Select>
                  {form.formState.errors.categoria && (
                    <p className="text-sm text-red-500">
                      {form.formState.errors.categoria.message}
                    </p>
                  )}
                </div>

                {/* Marca */}
                <div className="space-y-2">
                  <Label>Marca</Label>
                  <Input {...form.register("marca")} />
                </div>

                {/* Proveedor */}
                <div className="space-y-2">
                  <Label>Proveedor</Label>
                  <Input {...form.register("proveedor")} />
                </div>

                {/* Stock */}
                <div className="space-y-2">
                  <Label>Stock</Label>
                  <Input type="number" {...form.register("stock")} />
                </div>

                {/* Stock Minimo */}
                <div className="space-y-2">
                  <Label>Stock Mínimo</Label>
                  <Input type="number" {...form.register("stockMinimo")} />
                </div>

                {/* Precio */}
                <div className="space-y-2">
                  <Label>Precio</Label>
                  <Input type="number" {...form.register("precio")} />
                </div>

                {/* Descripción */}
                <div className="space-y-2 md:col-span-2">
                  <Label>Descripción</Label>
                  <Textarea rows={4} {...form.register("descripcion")} />
                </div>

                <div className="md:col-span-2 flex justify-end gap-2 pt-4">
                  <Button type="button" variant="outline">
                    Cancelar
                  </Button>

                  <Button type="submit">Guardar Producto</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

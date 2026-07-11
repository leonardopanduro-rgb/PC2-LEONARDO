import { Link } from "react-router-dom";

import type { Product } from "../api/Api";

interface ProductTableProps {
  products: Product[];

  onDelete: (id: number) => void;
}

function ProductTable({ products, onDelete }: ProductTableProps) {
  return (
    <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
      <table className="table table-zebra">
        <thead>
          <tr>
            <th>ID</th>
            <th className="border p-2">Nombre</th>
            <th className="border p-2">CategorÃ­a</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Disponibilidad</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.price}</td>
              <td>{product.stock}</td>
              <td>
                <span className="badge badge-outline">
                  {product.availability}
                </span>
              </td>

              <td className="flex gap-2">
                <Link
                  className="btn btn-ghost btn-xs"
                  to={`/products/${product.id}`}
                >
                  Ver
                </Link>{" "}
                <Link
                  className="btn btn-ghost btn-xs"
                  to={`/products/${product.id}/edit`}
                >
                  Editar
                </Link>{" "}
                <button
                  className="btn btn-error btn-xs"
                  type="button"
                  onClick={() => onDelete(product.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;

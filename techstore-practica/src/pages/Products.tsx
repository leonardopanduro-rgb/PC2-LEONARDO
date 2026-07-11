import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  deleteProduct,
  getErrorMessage,
  getProducts,
  type Product,
} from "../api/Api";

import ProductTable from "../components/ProductTable";

function Products() {
  const [products, setProducts] = useState<Product[]>([]);

  const [page, setPage] = useState(0);

  const [totalPages, setTotalPages] = useState(0);

  const [message, setMessage] = useState("");

  async function loadProducts() {
    try {
      const response = await getProducts(page, 10);

      setProducts(response.content);

      setTotalPages(response.totalPages);

      setMessage("");
    } catch (error: unknown) {
      setMessage(
        getErrorMessage(error, "Error al cargar productos")
      );
    }
  }

  useEffect(() => {
    loadProducts();
  }, [page]);

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Â¿Seguro que deseas eliminar este producto?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteProduct(id);

      await loadProducts();
    } catch (error: unknown) {
      setMessage(
        getErrorMessage(error, "Error al eliminar producto")
      );
    }
  }

  return (
    <main className="mx-auto max-w-6xl p-4">
      <div className="mb-4 flex items-center justify-between gap-4">
      <h1 className="text-2xl font-bold">Productos</h1>

      <Link className="btn btn-primary" to="/products/new">Crear producto</Link>
      </div>

      {message && <div className="alert alert-error mb-4">{message}</div>}

      <ProductTable
        products={products}
        onDelete={handleDelete}
      />

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          className="btn btn-sm"
          type="button"
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Anterior
        </button>

        <span>
          {" "}
          PÃ¡gina {totalPages === 0 ? 0 : page + 1} de {totalPages}{" "}
        </span>

        <button
          className="btn btn-sm"
          type="button"
          disabled={page + 1 >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          Siguiente
        </button>
      </div>
    </main>
  );
}

export default Products;

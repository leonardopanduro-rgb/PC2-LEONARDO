import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import { getErrorMessage, getProduct, type Product } from "../api/Api";

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);

  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadProduct() {
      const productId = Number(id);

      if (!id || Number.isNaN(productId)) {
        setMessage("ID de producto invÃ¡lido");
        return;
      }

      try {
        const response = await getProduct(productId);

        setProduct(response);

        setMessage("");
      } catch (error: unknown) {
        setMessage(getErrorMessage(error, "Error al cargar el producto"));
      }
    }

    loadProduct();
  }, [id]);

  if (message) {
    return (
      <main className="mx-auto max-w-3xl p-4">
        <div className="alert alert-error mb-4">{message}</div>
        <Link className="btn" to="/products">
          Volver a productos
        </Link>
      </main>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center p-12">
        <span className="loading loading-spinner loading-lg" />
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-3xl p-4">
      <section className="card bg-base-100 shadow-md">
        <div className="card-body gap-3">
          <h1 className="card-title text-2xl">{product.name}</h1>

          <p>ID: {product.id}</p>
          <p>DescripciÃ³n: {product.description}</p>
          <p>CategorÃ­a: {product.category}</p>
          <p>Precio: {product.price}</p>
          <p>Stock: {product.stock}</p>
          <p>Disponibilidad: {product.availability}</p>

          {product.imageUrl && (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="max-h-64 max-w-xs rounded-box object-contain"
            />
          )}

          <div className="card-actions mt-4">
            <Link
              className="btn btn-primary"
              to={`/products/${product.id}/edit`}
            >
              Editar producto
            </Link>

            <Link className="btn" to="/products">
              Volver a productos
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetail;

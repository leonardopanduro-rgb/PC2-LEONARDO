import { useEffect, useState } from "react";

import type { FormEvent } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import {
  createProduct,
  getErrorMessage,
  getProduct,
  updateProduct,
  type ProductAvailability,
  type ProductRequest,
} from "../api/Api";

function ProductForm() {
  const { id } = useParams();

  const isEditing = Boolean(id);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const [availability, setAvailability] =
    useState<ProductAvailability>("DISPONIBLE");

  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!id) {
      return;
    }

    async function loadProduct() {
      try {
        const productId = Number(id);

        if (Number.isNaN(productId)) {
          setMessage("ID de producto invÃ¡lido");
          return;
        }

        const product = await getProduct(productId);

        setName(product.name);
        setDescription(product.description);
        setCategory(product.category ?? "");
        setPrice(product.price?.toString() ?? "");
        setStock(product.stock?.toString() ?? "");
        setImageUrl(product.imageUrl ?? "");
        setAvailability(product.availability);
      } catch (error: unknown) {
        setMessage(getErrorMessage(error, "Error al cargar el producto"));
      }
    }

    loadProduct();
  }, [id]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name || !description) {
      setMessage("Completa el nombre y la descripciÃ³n");
      return;
    }

    const data: ProductRequest = {
      name,
      description,

      category: category || null,

      price: price === "" ? null : Number(price),
      stock: stock === "" ? null : Number(stock),

      imageUrl: imageUrl || null,

      availability,
    };

    if (
      (data.price !== null && Number.isNaN(data.price)) ||
      (data.stock !== null && Number.isNaN(data.stock))
    ) {
      setMessage("Precio y stock deben ser nÃºmeros vÃ¡lidos");
      return;
    }

    try {
      if (isEditing) {
        const updatedProduct = await updateProduct(Number(id), data);

        navigate(`/products/${updatedProduct.id}`);
      } else {
        const createdProduct = await createProduct(data);

        navigate(`/products/${createdProduct.id}`);
      }
    } catch (error: unknown) {
      setMessage(
        getErrorMessage(
          error,
          isEditing
            ? "Error al actualizar el producto"
            : "Error al crear el producto",
        ),
      );
    }
  }

  return (
    <main className="min-h-[calc(100vh-64px)] bg-base-200 p-4">
      <section className="card bg-base-100 mx-auto max-w-xl shadow-md">
        <div className="card-body">
          <h1 className="card-title text-2xl">
            {isEditing ? "Editar producto" : "Crear producto"}
          </h1>

          <form className="mt-2 grid gap-4" onSubmit={handleSubmit}>
            <input
              className="input input-bordered w-full"
              type="text"
              placeholder="Nombre"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <textarea
              className="textarea textarea-bordered w-full"
              placeholder="DescripciÃ³n"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />

            <input
              className="input input-bordered w-full"
              type="text"
              placeholder="CategorÃ­a"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            />

            <input
              className="input input-bordered w-full"
              type="number"
              step="0.01"
              placeholder="Precio"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
            />

            <input
              className="input input-bordered w-full"
              type="number"
              placeholder="Stock"
              value={stock}
              onChange={(event) => setStock(event.target.value)}
            />

            <input
              className="input input-bordered w-full"
              type="url"
              placeholder="URL de imagen"
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
            />

            <select
              className="select select-bordered w-full"
              value={availability}
              onChange={(event) =>
                setAvailability(event.target.value as ProductAvailability)
              }
            >
              <option value="DISPONIBLE">Disponible</option>
              <option value="AGOTADO">Agotado</option>
              <option value="PROXIMAMENTE">PrÃ³ximamente</option>
            </select>

            <button className="btn btn-primary" type="submit">
              {isEditing ? "Actualizar" : "Crear"}
            </button>
          </form>

          {message && <div className="alert alert-error mt-4">{message}</div>}

          <Link className="btn mt-4" to="/products">
            Cancelar
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ProductForm;

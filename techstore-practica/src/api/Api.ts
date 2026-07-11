import axios from "axios";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

export interface AuthResponse {
  token: string;
}

export interface PostRegister {
  username: string;

  email: string;

  password: string;

  fullName: string;
}

export async function registerUser(
  data: PostRegister
): Promise<AuthResponse> {
  const response = await axios.post<AuthResponse>(
    `${backendUrl}/auth/register`,
    data
  );

  return response.data;
}

export interface PostLogin {
  username: string;

  password: string;
}

export async function loginUser(
  data: PostLogin
): Promise<AuthResponse> {
  const response = await axios.post<AuthResponse>(
    `${backendUrl}/auth/login`,
    data
  );

  return response.data;
}

export type ProductAvailability =
  | "DISPONIBLE"
  | "AGOTADO"
  | "PROXIMAMENTE";

export interface Product {
  id: number;

  name: string;

  description: string;

  category: string | null;

  price: number | null;

  stock: number | null;

  imageUrl: string | null;

  availability: ProductAvailability;
}

export interface ProductPage {
  content: Product[];

  totalPages: number;

  totalElements: number;

  number: number;

  size: number;
}

function getAuthConfig() {
  const token = localStorage.getItem("token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
}

export async function getProducts(
  page: number,
  size = 10
): Promise<ProductPage> {
  const response = await axios.get<ProductPage>(
    `${backendUrl}/products`,
    {
      params: { page, size },

      ...getAuthConfig(),
    }
  );

  return response.data;
}

export async function getProduct(id: number): Promise<Product> {
  const response = await axios.get<Product>(
    `${backendUrl}/products/${id}`,
    getAuthConfig()
  );

  return response.data;
}

export interface ProductRequest {
  name: string;

  description: string;

  category: string | null;

  price: number | null;

  stock: number | null;

  imageUrl: string | null;

  availability: ProductAvailability;
}

export async function createProduct(
  data: ProductRequest
): Promise<Product> {
  const response = await axios.post<Product>(
    `${backendUrl}/products`,
    data,
    getAuthConfig()
  );

  return response.data;
}

export async function updateProduct(
  id: number,
  data: ProductRequest
): Promise<Product> {
  const response = await axios.put<Product>(
    `${backendUrl}/products/${id}`,
    data,
    getAuthConfig()
  );

  return response.data;
}

export async function deleteProduct(id: number): Promise<void> {
  await axios.delete(
    `${backendUrl}/products/${id}`,
    getAuthConfig()
  );
}

export function getErrorMessage(
  error: unknown,
  defaultMessage: string
): string {
  if (axios.isAxiosError(error)) {
    const backendError = error.response?.data as
      | { error?: string; message?: string; detail?: string }
      | string
      | undefined;

    if (typeof backendError === "string") {
      return backendError;
    }

    return (
      backendError?.error ||
      backendError?.message ||
      backendError?.detail ||
      defaultMessage
    );
  }

  return defaultMessage;
}

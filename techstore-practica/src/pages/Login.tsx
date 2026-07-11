import { useState } from "react";

import type { FormEvent } from "react";

import { useNavigate } from "react-router-dom";

import { getErrorMessage, loginUser } from "../api/Api";

function Login() {
  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!username || !password) {
      setMessage("Completa todos los campos");

      return;
    }

    const data = {
      username,
      password,
    };

    try {
      const response = await loginUser(data);

      localStorage.setItem("token", response.token);

      navigate("/products");
    } catch (error: unknown) {
      setMessage(getErrorMessage(error, "Error al iniciar sesion"));
    }
  }

  return (
    <main className="min-h-[calc(100vh-64px)] bg-base-200 p-4">
      <form
        onSubmit={handleSubmit}
        className="card bg-base-100 mx-auto mt-12 max-w-md shadow-md"
      >
        <div className="card-body gap-4">
          <h1 className="card-title text-2xl">Login</h1>

          <input
            className="input input-bordered w-full"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />

          <input
            className="input input-bordered w-full"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <button className="btn btn-primary w-full" type="submit">
            Iniciar sesion
          </button>

          {message && <div className="alert alert-error">{message}</div>}
        </div>
      </form>
    </main>
  );
}

export default Login;

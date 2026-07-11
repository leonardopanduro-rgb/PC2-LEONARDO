import { Link } from "react-router-dom";

function Navbar() {
  const hasToken = Boolean(localStorage.getItem("token"));

  function handleLogout() {
    localStorage.removeItem("token");

    window.location.href = "/login";
  }

  return (
    <nav className="navbar bg-base-200 px-4 shadow-sm">
      <div className="navbar-start">
        <Link className="btn btn-ghost text-xl" to="/products">
          TechStore
        </Link>
      </div>
      <div className="navbar-end gap-2">
        <Link className="btn btn-ghost btn-sm" to="/register">
          Registro
        </Link>

        <Link className="btn btn-ghost btn-sm" to="/login">
          Login
        </Link>

        <Link className="btn btn-ghost btn-sm" to="/products">
          Productos
        </Link>

        {hasToken && (
          <button
            className="btn btn-neutral btn-sm"
            type="button"
            onClick={handleLogout}
          >
            Cerrar sesion
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

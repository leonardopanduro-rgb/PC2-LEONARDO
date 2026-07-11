import {link} from "react-router-dom";

function Navbar() {
  const hastoken = Boolean(localStorage.getItem("token"));

  function handleLogout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }
  return (
    <nav className="flex gap-4 p-4 border-6">
      <link to='/register'>Register</link>
        <link to='/login'>Login</link>
        <link to='/products'>Products</link>
        {hastoken && (
            <button type ="button" onClick={handleLogout}>
                Cerrar Sesion 
            </button>
        )}
    </nav>
  );
}
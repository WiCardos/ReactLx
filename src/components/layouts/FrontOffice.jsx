import { Link, Outlet } from "react-router-dom";

export default function FrontOffice() {
  return (
    // A nova página deve usar o layout master da aplicação, com Navbar e Footer.
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <Link className="navbar-brand" to="/">
          ReactLx
        </Link>
        <div className="navbar-nav gap-3">
          <Link className="nav-link" to="/">
            Home
          </Link>
          <Link className="nav-link" to="/content">
            Conteúdo
          </Link>
          <Link className="nav-link" to="/courses">
            Cursos
          </Link>
          <Link className="nav-link" to="/prendas">
            Prendas de Natal
          </Link>
        </div>
      </nav>

      <main className="flex-grow-1">
        <Outlet />
      </main>

      {/* A nova página deve usar o layout master da aplicação, com Navbar e Footer. */}
      <footer className="bg-grey border-top text-center py-3 text-muted">
        <small>CESAE — Software Developer | Prendas de Natal</small>
      </footer>
    </div>
  );
}
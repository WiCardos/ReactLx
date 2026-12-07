import { Link } from "react-router-dom";

export default function PrendaItem({ prenda }) {
  return (
    <li className="prenda-card">
      <h3>{prenda.nome}</h3>
      <p>Para: {prenda.destinatario}</p>
      {/* Cada produto deve ter um link para a sua página de detalhe. */}
      <Link to={`/prendas/${prenda.id}`} className="prenda-link">
        Ver detalhes
      </Link>
    </li>
  );
}
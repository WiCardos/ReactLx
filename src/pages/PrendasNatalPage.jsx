import { useState } from "react";
import { Link } from "react-router-dom";
import { PRENDAS_NATAL, RESPONSAVEIS } from "../data/prendasNatal";
import "./PrendasNatalPage.css";

export default function PrendasNatalPage() {
  const [responsavelAtivo, setResponsavelAtivo] = useState(null);

  //Quando não existem dados de prendas
  if (!Array.isArray(PRENDAS_NATAL)) {
    return (
      <section className="prendas-container">
        <h2>Prendas de Natal</h2>
        <p className="prendas-erro">
          Erro ao carregar os dados das prendas de Natal.
        </p>
      </section>
    );
  }

  //filtra as prendas do responsável ou devolve um arry vazio
  const prendasFiltradas = responsavelAtivo
    ? PRENDAS_NATAL.filter((prenda) => prenda.responsavel === responsavelAtivo)
    : [];

  return (
    <section className="prendas-container">
      <h2>Prendas de Natal</h2>
      <p>Seleciona um responsável para ver as prendas atribuídas.</p>

      <div className="prendas-tabs" role="tablist" aria-label="Responsáveis">
        {RESPONSAVEIS.map((responsavel) => {
          const isActive = responsavelAtivo === responsavel;
          return (
            <button
              key={responsavel}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`prendas-tab ${isActive ? "active" : ""}`}
              onClick={() => setResponsavelAtivo(responsavel)}
            >
              {responsavel}
            </button>
          );
        })}
      </div>

      {/* se um responsavel foi selecionado */}
      {!responsavelAtivo? (
        <p className="prendas-info">
          Nenhuma lista selecionada. Clica num separador para ver as prendas.
        </p>
      //se a lista de prendas desse responsavel está vazia
      ) : prendasFiltradas.length === 0 ? (
        <p className="prendas-vazio">
          {responsavelAtivo} não tem prendas atribuídas neste momento.
        </p>
        // se há prendas associadas a esse responsavel
      ) : (
        <ul className="prendas-lista">
          {prendasFiltradas.map((prenda) => (
            <li key={prenda.id} className="prenda-card">
              <h3>{prenda.nome}</h3>
              <p>Para: {prenda.destinatario}</p>
              <Link to={`/prendas/${prenda.id}`} className="prenda-link">
                Ver detalhes
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
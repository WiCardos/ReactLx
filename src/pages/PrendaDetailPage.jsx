import { Link, useParams } from "react-router-dom";
import { PRENDAS_NATAL } from "../data/prendasNatal";

export default function PrendaDetailPage() {
  const { id } = useParams();

  //Quando não existem dados de prendas
  if (!Array.isArray(PRENDAS_NATAL)) {
    return (
      <section className="prendas-container">
        <h2>Detalhe da Prenda</h2>
        <p className="prendas-erro">Erro ao carregar os dados das prendas.</p>
        <Link to="/prendas">Voltar a Prendas de Natal</Link>
      </section>
    );
  }

  const prenda = PRENDAS_NATAL.find((item) => String(item.id) === id);

  if (!prenda) {
    return (
      <section className="prendas-container">
        <h2>Prenda não encontrada</h2>
        <p className="prendas-erro">
          Não existe nenhuma prenda com o identificador "{id}".
        </p>
        <Link to="/prendas">Voltar a Prendas de Natal</Link>
      </section>
    );
  }

  return (
    <section className="prendas-container">
      <h2>{prenda.nome}</h2>
      <p>
        <strong>Responsável:</strong> {prenda.responsavel}
      </p>
      <p>
        <strong>Destinatário:</strong> {prenda.destinatario}
      </p>
      <p>
        <strong>Preço:</strong> {prenda.preco.toFixed(2)} €
      </p>
      <p>
        <strong>Loja:</strong> {prenda.loja}
      </p>
      {prenda.descricao && (
        <p>
          <strong>Notas:</strong> {prenda.descricao}
        </p>
      )}
      <Link to="/prendas" className="prenda-link">
        ← Voltar à lista de Prendas de Natal
      </Link>
    </section>
  );
}
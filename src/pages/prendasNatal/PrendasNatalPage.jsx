import { useState } from "react";
import { PRENDAS_NATAL, RESPONSAVEIS } from "../../data/prendasNatal";
import "./PrendasNatalPage.css";
import PrendaItem from "../../components/prendasNatal/PrendaItem";
import ResponsavelTabs from "../../components/prendasNatal/ResponsavelTabs";


export default function PrendasNatalPage() {
  const [responsavelAtivoId, setResponsavelAtivoId] = useState(null);

  // Se os dados não forem carregados corretamente, deve aparecer uma mensagem de erro.
  //Quando não existem dados de prendas
  if (
    !Array.isArray(PRENDAS_NATAL) ||
    !Array.isArray(RESPONSAVEIS) ||
    PRENDAS_NATAL.length === 0 ||
    RESPONSAVEIS.length === 0
  ) {
    return (
      <section className="prendas-container">
        <h2>Prendas de Natal</h2>
        <p className="prendas-erro">
          Erro ao carregar os dados das prendas de Natal.
        </p>
      </section>
    );
  }

  // vai buscar um responsavel, se existe
  const responsavelSelecionado = RESPONSAVEIS.find(
    (r) => r.id === responsavelAtivoId
  );
  // console.log(responsavelSelecionado);
  //filtra as prendas do responsável ou devolve um arry vazio
const prendasFiltradas = responsavelSelecionado
    ? PRENDAS_NATAL.filter(
        (prenda) =>
          prenda.responsavelId === responsavelSelecionado.id ||
          prenda.responsavel === responsavelSelecionado.nome
      )
    : [];

  return (
    <section className="prendas-container">
      <h2>Prendas de Natal</h2>
      <p>Seleciona um responsável para ver as prendas atribuídas.</p>
      {/* Cria, pelo menos, dois separadores aplicados ao teu exemplo. */}
      {/* se isto precisava de ser um componente? não, mas é só para mostrar que pode xD */}
      <ResponsavelTabs 
        onSelectResponsavel={setResponsavelAtivoId}
        responsaveis={RESPONSAVEIS}
        responsavelAtivoId={responsavelAtivoId}
      />

      {/* se um responsavel não foi selecionado */}
      {/* Ao carregar a página, nenhuma lista de prendas deve estar visível. */}
      {!responsavelSelecionado? (
        <p className="prendas-info">
          Nenhuma lista selecionada. Clica num separador para ver as prendas.
        </p>
      //se a lista de prendas desse responsavel está vazia
      // Se um responsável não tiver prendas atribuídas, deve aparecer uma mensagem adequada.
      ) : prendasFiltradas.length === 0 ? (
        <p className="prendas-vazio">
          {responsavelSelecionado.nome} não tem prendas atribuídas neste momento. É um Grinch!
        </p>
        // se há prendas associadas a esse responsavel
      ) : (
        // Ao clicar num separador, devem aparecer apenas as prendas desse responsável.
        <ul className="prendas-lista">
          {prendasFiltradas.map((prenda) => (
            // se isto precisava de ser um componente? não, mas é só para mostrar que pode xD
            <PrendaItem key={prenda.id} prenda={prenda}/>
          ))}
        </ul>
      )}
    </section>
  );
}
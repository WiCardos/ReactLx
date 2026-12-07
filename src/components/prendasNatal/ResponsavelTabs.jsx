export default function ResponsavelTabs({
  responsaveis,
  responsavelAtivoId,
  onSelectResponsavel,
}) {
  return (
    <div className="prendas-tabs" role="tablist" aria-label="Responsáveis">
      {responsaveis.map((responsavel) => {
        const isActive = responsavelAtivoId === responsavel.id;
        return (
          <button
            key={responsavel.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            // O separador ativo deve ser evidenciado visualmente, por exemplo com uma cor diferente.
            className={`prendas-tab ${isActive ? "active" : ""}`}
            onClick={() => onSelectResponsavel(responsavel.id)}
          >
            {responsavel.nome}
          </button>
        );
      })}
    </div>
  );
}
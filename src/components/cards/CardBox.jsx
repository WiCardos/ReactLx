import "./cards.css";
import ComponentCard from "./ComponentCard";
import { CORE_CONCEPTS } from "../../data/coreConcepts";
import ShoppingItem from "../ShoppingItem";
import { listaCompras } from "../../data/ourData";

export default function CardBox() {
  return (
    <div className="container">
      <h5 className="mb-3 text-center">Carregamento de Listas</h5>

      <div className="row g-3 mb-4">
        {CORE_CONCEPTS.map((item) => (
          <div className="col-12 col-sm-6 col-lg-3" key={item.title}>
            <ComponentCard {...item} />
          </div>
        ))}
      </div>

      <div className="row g-3">
        {listaCompras.map((sItem) => (
          <div className="col-6 col-md-4 col-lg-3" key={sItem.id}>
            <ShoppingItem {...sItem} />
          </div>
        ))}
      </div>
    </div>
  );
}
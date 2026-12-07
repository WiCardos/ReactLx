import "./cards.css";
import ComponentCard from "./ComponentCard";
import { CORE_CONCEPTS } from "../../data/coreConcepts";
import ShoppingItem from "../ShoppingItem";
import { listaCompras } from "../../data/ourData";

export default function CardBox() {
  return (
    <div className="container">
      <div className="row">
        <h5>Carregamento de Listas</h5>

        {CORE_CONCEPTS.map((item) => (
          <ComponentCard className="col-3" {...item} key={item.title} />
        ))}

        {listaCompras.map((sItem) => (
          <ShoppingItem className="col-3" {...sItem} key={sItem.id}/>
        ))}
      </div>
    </div>
  );
}
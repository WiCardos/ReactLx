import { useState } from "react";
import Discount from "../components/Discount";
import Delete from "../components/Delete";

export default function InteratividadePage() {
  const [count, setCount] = useState(0);

  return (
    <section className="container py-4">
      <h2>Estado e Interatividade</h2>

      <div className="mb-4">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Count is {count}
        </button>
      </div>

      <Discount />
      <Delete />
    </section>
  );
}
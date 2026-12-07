import { useParams } from "react-router-dom"

export default function CourseDetail() {

  let {name} = useParams();
  console.log(name);

  return <>
    <p>Nome do Curso:</p>
    <p>Regime</p>
    <p>Conteudo:</p>
  </>
}
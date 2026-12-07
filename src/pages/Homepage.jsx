import { Link } from "react-router-dom"

export default function Homepage(){
    return <div>
        <h6>As minhas funcionalidades</h6><br />
        <Link to="/content">Conteúdo</Link><br />
        <Link to="/courses">Cursos</Link> <br />
        {/* Criar uma página Prendas de Natal acessível através de um link na HomePage. */}
        <Link to="/prendas">Prendas de Natal</Link> <br />
    </div>
} 
import { Link } from "react-router-dom"

export default function ContentPage(){
    return <div>
        <h6>Coisas</h6><br />
        <Link to="/componentes">Componentes</Link> <br />
        <Link to="/interatividade">Interatividade</Link> <br />
        <Link to="/listas">Listas</Link> <br />
        <Link to="/auth">Login</Link> <br />
    </div>
} 
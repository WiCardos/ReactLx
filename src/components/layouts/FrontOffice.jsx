import { Outlet } from "react-router-dom";

export default function FrontOffice() {
  return <>
    <p>Menu</p>
    <Outlet/>
    <p>Rodapé</p>
  </>
}
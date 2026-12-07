import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage";
import ContentPage from './pages/ContentPage'
import FrontOffice from './components/layouts/FrontOffice'
import ErrorPage from './pages/ErrorPage'
import CoursesList from './pages/CoursesList'
import CourseDetail from './pages/CourseDetail'
import PrendasNatalPage from "./pages/prendasNatal/PrendasNatalPage";
import PrendaDetailPage from "./pages/prendasNatal/PrendaDetailPage";
import ComponentesPage from "./pages/ComponentesPage";
import InteratividadePage from "./pages/InteratividadePage";
import ListasPage from "./pages/ListasPage";
import AuthPage from "./pages/AuthPage";


const routes = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage/>,
    element: <FrontOffice/>,
    children: [
      { path: "/", element: <Homepage/> },
      { path: "/content", element: <ContentPage/> },
      { path: "/courses", element: <CoursesList/> },
      { path: "/course-detail/:name", element: <CourseDetail/> },
      { path: "/componentes", element: <ComponentesPage /> },
      { path: "/interatividade", element: <InteratividadePage /> },
      { path: "/listas", element: <ListasPage /> },
      { path: "/auth", element: <AuthPage /> },
      // A nova página deve usar o layout master da aplicação, com Navbar e Footer.
      { path: "/prendas", element: <PrendasNatalPage/> },
      { path: "/prendas/:id", element: <PrendaDetailPage/> },
    ]
  }
]);

function App() {
  const [count, setCount] = useState(0)
  return <RouterProvider router={routes} />
}

export default App
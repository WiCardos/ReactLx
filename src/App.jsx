import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import FirstComponent from './components/FirstCompenent'
import MainGoal from './components/MainGoal'
import Card from './components/Card'
import { arrayObjetivos, userData, cGoalsData } from './data/ourData'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import CourseGoal from './components/CourseGoal'
import Login from './components/Login'
import Discount from './components/Discount'
import Delete from './components/Delete'
import CardBox from './components/cards/CardBox'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage";
import ContentPage from './pages/ContentPage'
import FrontOffice from './components/layouts/FrontOffice'
import ErrorPage from './pages/ErrorPage'
import CoursesList from './pages/CoursesList'
import CourseDetail from './pages/CourseDetail'
import PrendasNatalPage from "./pages/prendasNatal/PrendasNatalPage";
import PrendaDetailPage from "./pages/prendasNatal/PrendaDetailPage";

// const routes = createBrowserRouter([
//   { path: '/', element: <Homepage /> },
//   { path: '/content', element: <ContentPage /> }
// ]);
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
      // A nova página deve usar o layout master da aplicação, com Navbar e Footer.
      { path: "/prendas", element: <PrendasNatalPage/> },
      { path: "/prendas/:id", element: <PrendaDetailPage/> },
    ]
  }
]);

function App() {
  const [count, setCount] = useState(0)
  // return (
  //   <>
  //   <CardBox/>
  //   <Delete/>
  //   <Discount/>
  //   <FirstComponent/>
  //   {/* <CourseGoal title ={cGoalsData.title} desc={cGoalsData.description}/> */}
  //   <CourseGoal {...cGoalsData}/>
  //   <Login/>
  //   <br />
  //   <MainGoal pao = {arrayObjetivos[0]} />
  //   <MainGoal pao = {arrayObjetivos[1]} />
  //   <MainGoal pao = {arrayObjetivos[2]} />
  //   {/* <MainGoal pao = {arrayObjetivos.first} />
  //   <MainGoal pao = {arrayObjetivos.second} />
  //   <MainGoal pao = {arrayObjetivos.third} /> */}
  //     <section id="center">
  //       <div className="hero">
  //         <img src={heroImg} className="base" width="170" height="179" alt="" />
  //         <img src={reactLogo} className="framework" alt="React logo" />
  //         <img src={viteLogo} className="vite" alt="Vite logo" />
  //       </div>
  //       <div>
  //         {/* <h1>Get started</h1> */}
  //         <h1>Vamos começar React em SD</h1>
  //         <p>
  //           Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
  //         </p>
  //       </div>
  //       <button
  //         type="button"
  //         className="counter"
  //         onClick={() => setCount((prev) => prev + 1)}
  //       >
  //         Count is {count}
  //       </button>
  //     </section>

  //     <div className="ticks"></div>

  //     <section id="next-steps">
  //       {/* marca de docs */}
  //       <Card 
  //         firstName={userData.firstName} 
  //         lastName={userData.lastName} 
  //         title={userData.title}
  //       />
  //       <Card {...userData}/>
  //       <Card firstName="Bruno" title="Coordenador" />
  //       <Card firstName="António" title="Formador" />
  //     </section>
  //     <div className="ticks"></div>
  //     <section id="spacer"></section>
  //   </>
  // )
  return <RouterProvider router={routes} />
}

export default App

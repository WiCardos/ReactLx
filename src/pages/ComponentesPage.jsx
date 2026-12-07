import MainGoal from "../components/MainGoal";
import CourseGoal from "../components/CourseGoal";
import Card from "../components/Card";
import { arrayObjetivos, userData, cGoalsData } from "../data/ourData";

export default function ComponentesPage() {
  return (
    <section className="container py-4">
      <h2>Componentes e Props</h2>

      {/* <CourseGoal title ={cGoalsData.title} desc={cGoalsData.description}/> */}
      <CourseGoal {...cGoalsData} />

      <h3>Objetivos</h3>
      <MainGoal pao={arrayObjetivos[0]} />
      <MainGoal pao={arrayObjetivos[1]} />
      <MainGoal pao={arrayObjetivos[2]} />
      {/* <MainGoal pao = {arrayObjetivos.first} />
     <MainGoal pao = {arrayObjetivos.second} />
     <MainGoal pao = {arrayObjetivos.third} /> */}

      <h3>Cartões</h3>
      <section id="next-steps" className="cartoes-wrapper">
        <Card
          firstName={userData.firstName}
          lastName={userData.lastName}
          title={userData.title}
        />
        <Card {...userData} />
        <Card firstName="Bruno" title="Coordenador" />
        <Card firstName="António" title="Formador" />
      </section>
    </section>
  );
}
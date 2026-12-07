import './CourseGoal.css';
import ButtonComponent from './ButtonComponent';
import { useState } from 'react';
import { EXAMPLES } from '../data/coreConcepts';

export default function CourseGoal(props) {

  //HOOKS DO REACT: USESTATE
  const [myCourse, setMyCourse] = useState();

  function handleClick(message) {
    setMyCourse(message);
  }

  return (
    <div className="course-goal">
      <h2>TITLE: {props.title}</h2>
      <p>DESCRIPTION: {props.description}</p>
      <menu>
        <ButtonComponent isActive = {myCourse == 'jsx'} functionForClick={() =>
          handleClick('jsx')}> JSX </ButtonComponent>
        <ButtonComponent isActive = {myCourse == 'props'} functionForClick={() =>
          handleClick('props')}> Props </ButtonComponent>
        <ButtonComponent isActive = {myCourse == 'state'} functionForClick={() =>
          handleClick('state')}> State </ButtonComponent>
      </menu>
      <div>{!myCourse ? (
        <p>Seleciona uma opção</p>
      ) : (
        <div>
          <p>{EXAMPLES[myCourse].title}</p>
          <p>{EXAMPLES[myCourse].description}</p>
        </div>
      )}
      </div>
    </div>
  );
}

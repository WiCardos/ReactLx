import ButtonComponent from './ButtonComponent';
// Primeiro componente
export default function FirstComponent() {
  return(
  <>
    <p>Primeiro componente de React!</p>
    <ButtonComponent functionForClick={() => alert('Registar clicked!')}> Registar </ButtonComponent> 
  </>
  );
}
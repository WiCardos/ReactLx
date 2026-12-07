import './Login.css'
import ButtonComponent from './ButtonComponent';
import { useState } from 'react';

export default function Login() {

  const [estaActive, setActive] = useState();

  function handleClick(message){
    // console.log(message);
    // alert(message);
    setActive(message);
  }

  return (
    <div>
      <h2>Login</h2>
      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input />
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" />
        </div>
      </div>

      <p className="form-actions">

      </p>
      {/* <ButtonComponent isActive = {estaActive == 'active'} functionForClick={() => 
        handleClick('active')}> Login </ButtonComponent> */}
      <ButtonComponent isActive = {estaActive} functionForClick={() => 
        setActive(true)}> Login </ButtonComponent>
    </div>
  );
}
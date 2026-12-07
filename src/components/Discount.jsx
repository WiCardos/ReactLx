import ButtonComponent from './ButtonComponent';
import { useState } from 'react';

export default function Discount() {

  const [myValue, setMyValue] = useState('100€');

  function handleClick(message) {
    setMyValue(message);
  }

  return (
    <div>
      <p data-testid="price">{myValue}</p>
      <ButtonComponent functionForClick={() => handleClick('75€')}>Apply Discount</ButtonComponent>
      <button onClick={()=>handleClick('76€')}>Apply Discount</button>
      
      <button onClick={()=>setMyValue('77€')}>Apply Discount</button>
    </div>
  );
}

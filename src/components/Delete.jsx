import './Delete.css';
import { useState } from 'react';

export default function Delete() {
    const [isHidden, setHidden] = useState(true);

  return (
    <div>
      <div data-testid="alert" id="alert" hidden={isHidden}>
        <h2>Are you sure?</h2>
        <p>These changes can't be reverted!</p>
        <button >Proceed</button>
      </div>
      <button onClick={()=>setHidden((prev)=> !prev)}>Delete</button>
    </div>
  );
}

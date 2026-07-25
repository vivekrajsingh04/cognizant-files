import React, { useState } from 'react';
import { CurrencyConvertor } from './CurrencyConvertor';

function App() {
  const [counter, setCounter] = useState(5);

  const sayHello = () => {
    alert('Hello Member!');
  };

  const handleIncrement = () => {
    setCounter((prev) => prev + 1);
    sayHello();
  };

  const handleDecrement = () => {
    setCounter((prev) => prev - 1);
  };

  const sayWelcome = (msg) => {
    alert(msg);
  };

  const handlePress = (e) => {
    alert('I was clicked');
  };

  return (
    <div>
      <h1>{counter}</h1>
      <div>
        <button onClick={handleIncrement}>Increment</button>
      </div>
      <div>
        <button onClick={handleDecrement}>Decrement</button>
      </div>
      <div>
        <button onClick={() => sayWelcome('welcome')}>Say welcome</button>
      </div>
      <div>
        <button onClick={handlePress}>Click on me</button>
      </div>

      <hr />

      <CurrencyConvertor />
    </div>
  );
}

export default App;
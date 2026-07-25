import React, { useState } from 'react';

export function CurrencyConvertor() {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currency.toLowerCase() === 'euro') {
      const euros = (amount / 80).toFixed(2);
      alert(`Converting to Euro Amount is ${euros}`);
    } else {
      alert(`Currency conversion for ${currency} is not configured.`);
    }
  };

  return (
    <div>
      <h2 style={{ color: 'green' }}>Currency Convertor!!!</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Amount: </label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
          />
        </div>
        <div>
          <label>Currency: </label>
          <textarea 
            value={currency} 
            onChange={(e) => setCurrency(e.target.value)} 
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
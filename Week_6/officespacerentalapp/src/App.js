import React from 'react';
import './App.css';

function App() {
  const element = "Office Space";
  const jsxatt = <img src="https://via.placeholder.com/300" width="25%" height="25%" alt="Office Space" />;
  const ItemName = { Name: "DBS", Rent: 50000, Address: 'Chennai' };

  const officeList = [
    { Name: "DBS", Rent: 50000, Address: 'Chennai' },
    { Name: "Regus", Rent: 75000, Address: 'Bangalore' },
    { Name: "WeWork", Rent: 55000, Address: 'Mumbai' }
  ];

  let colors = [];
  officeList.forEach((item) => {
    if (item.Rent <= 60000) {
      colors.push('textRed');
    } else {
      colors.push('textGreen');
    }
  });

  return (
    <div>
      <h1>{element}, at Affordable Range</h1>
      {jsxatt}
      <h1>Name: {ItemName.Name}</h1>
      <h3 className={ItemName.Rent <= 60000 ? 'textRed' : 'textGreen'}>
        Rent: Rs. {ItemName.Rent}
      </h3>
      <h3>Address: {ItemName.Address}</h3>

      <hr />

      <h2>Office Spaces List:</h2>
      {officeList.map((item, index) => (
        <div key={index}>
          <h1>Name: {item.Name}</h1>
          <h3 className={colors[index]}>Rent: Rs. {item.Rent}</h3>
          <h3>Address: {item.Address}</h3>
        </div>
      ))}
    </div>
  );
}

export default App;
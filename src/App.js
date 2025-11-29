import './App.css';
import { useState } from 'react';
import { Card, Card2, Card3, Salom, Salom2, Couter } from "./shox";

function App() {
  const [salom1, alik1] = useState([
    {title: "Dilshod", yosh: 15, maktab: 7, id: 1},
    {title: "Artur", yosh: 16, maktab: 3, id: 2},
    {title: "Mahsat", yosh: 17, maktab: 2, id: 3}
  ]);

  const delete1 = (id) => {
    alik1((pre) => pre.filter((event) => event.id !== id));
  };

  const [salom2, alik2] = useState([
    {title: "salom1", id: 1},
    {title: "salom2", id: 2},
    {title: "salom3", id: 3}
  ]);

  const delete2 = (id) => {
    alik2((pre) => pre.filter((event) => event.id !== id));
  };

  return (
    <div className='App'>
      {salom1.map((e) => {
        return(
          <div key={e.id} className="card">
            <h1>{e.title}</h1>
            <p>Yosh: {e.yosh}</p>
            <p>Maktab: {e.maktab}</p>
            <button onClick={() => delete1(e.id)}>CHOPISH🪓</button>
          </div>
        )
      })}

      <Salom />
      <Card />
      <Card2 />
      <Card3 />
      <Couter />

      <Salom2 name="Dilshod" />

      {salom2.map((e) => {
        return(
          <div key={e.id} className="card">
            <h1>{e.title}</h1>
            <button onClick={() => delete2(e.id)}>O'chir</button>
          </div>
        )
      })}
    </div>
  )
}

export default App;

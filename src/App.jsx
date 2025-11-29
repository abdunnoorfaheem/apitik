import { useContext } from 'react';
import Context from './context/Context';
import './App.css';

function App() {
  const { users } = useContext(Context); 

  return (
    <>
      {users.map((item) => (
        <div key={item.id} style={{ border: "1px solid gray", margin: "10px" }}>
          <h3>{item.title}</h3>
          <p>Price: {item.price}</p>
        </div>
      ))}
    </>
  );
}

export default App;

import { useContext, createContext } from 'react';
import ListToDo from './ListTodo.jsx';

const ChocalateContext = createContext();

function SambhajiNagar() {
  const name = 'Cadburry';
  return (
    <>
      <ChocalateContext.Provider value={name}>
        <div>
          <h1>Sambhaji Nagar</h1>
        </div>
        <Jalna />
      </ChocalateContext.Provider>
    </>
  );
}

// props is object type argument.
function Jalna() {
  const val = useContext(ChocalateContext);
  const food = useContext(ABContext);
  return (
    <div>
      <h2>
        Child 2: {val} : {food}{' '}
      </h2>
      <Parabhani />
    </div>
  );
}

function Parabhani() {
  const sadfgasd = useContext(ChocalateContext);
  return (
    <div>
      <h3>Child 3 : {sadfgasd}</h3>
    </div>
  );
}

export default SambhajiNagar;

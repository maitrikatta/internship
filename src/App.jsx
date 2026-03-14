import { useState, useContext, createContext } from 'react';
import StudentsPage from './components/page/Students';

const FamilyContext = createContext();

// Provier
export default function App() {
  const [age, setAge] = useState(24);
  const party = 'Shivsena';
  const ctxValue = {
    age: age,
    gender: 'male',
  };
  return (
    <div>
      <button
        onClick={() => {
          setAge(age + 1);
        }}
      >
        Click
      </button>
      <FamilyContext.Provider value={ctxValue}>
        <GrandFather />
        <Eknath />
      </FamilyContext.Provider>
    </div>
  );
}

function GrandFather() {
  return (
    <div>
      Bala Saheb Thakre
      <Father />
    </div>
  );
}
function Father() {
  return (
    <div>
      Uddha Thakre
      <Child />
    </div>
  );
}
// Consumer,
function Child() {
  const ctx = useContext(FamilyContext);
  return (
    <div>
      Aditya Thakre : {ctx.age} {ctx.gender}
    </div>
  );
}

function Eknath() {
  const ctx = useContext(FamilyContext);
  console.log('Age inside Eknath Component', ctx);
  return <div>Eknath : {ctx.age}</div>;
}

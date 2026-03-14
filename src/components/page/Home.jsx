import React from 'react';
import { useNavigate } from 'react-router';
function Home() {
  const navigate = useNavigate();
  return (
    <div>
      Home Page
      <button
        onClick={() => {
          navigate('/students');
        }}
      >
        Go to Students
      </button>
    </div>
  );
}

export default Home;

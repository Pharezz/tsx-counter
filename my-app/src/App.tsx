import React from 'react';
import Greeting from './components/Greeting';
import Counter from './components/Counter';

const App: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <Greeting name="Chika" />
      <hr />
      <Counter />
    </div>
  );
};

export default App;

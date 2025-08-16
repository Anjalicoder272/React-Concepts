import React, { useState, useEffect } from 'react';
import './App.css';

const ProgressBar = ({ progress }) => {
  const [animation, setAnimation] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimation(progress), 100);
  }, [progress]);

  return (
    <div className='outer'>
      <div
        className='inner'
        style={{ width: `${animation}%` }}
      >
        {animation}%
      </div>
    </div>
  );
};

const App = () => {
  const bars = [5, 10, 15, 20, 25];
  return (
    <div className='App'>
      <h1>Progress Bar</h1>
      {bars.map((value, index) => (
        <ProgressBar key={index} progress={value} />
      ))}
    </div>
  );
};

export default App;

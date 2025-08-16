import React from 'react';
import Parent from './Parent';
import DataContext from './userContext';

const App = () => {
  const data = "Hello Anjali Sharma !";

  return (
    <DataContext.Provider value={data}>
    <Parent/>
    </DataContext.Provider>
  );
};

export default App;

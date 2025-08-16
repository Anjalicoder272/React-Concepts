import React, { useContext } from 'react';
import DataContext from './userContext';

const GrandChild = () => {
 const data = useContext(DataContext);
  return (
    <div>
      <h4>GrandChild Component</h4>
      <p>{data}</p>
    </div>
  );
};

export default GrandChild;

import React from 'react';

function Greeting(props) {
  return <h2>Welcome {props.name}</h2>;
}

function App() {
  return (
    <div>
      <Greeting name="Deepak" />
    </div>
  );
}

export default App;

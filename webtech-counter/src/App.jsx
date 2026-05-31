import React, { useState } from 'react';

function App() {
  const [counter, setCounter] = useState(0);

  const handleCounter = (action) => {
    if (action === 'inc') setCounter(counter + 1);
    if (action === 'dec') setCounter(counter - 1);
    if (action === 'reset') setCounter(0);
  };

  return (
    <div className="container-fluid bg-dark text-light min-vh-100 d-flex align-items-center justify-content-center">
      <div className="text-center p-5 bg-secondary bg-opacity-25 rounded-4 shadow" style={{ width: '400px' }}>
        
        <small className="text-danger fw-bold">WEBTECH SOLUTIONS</small>
        <h3 className="my-2">Interactive Counter</h3>
        
        <div className="display-1 fw-bold my-4 bg-black bg-opacity-20 py-3 rounded border border-secondary border-opacity-10">
          {counter}
        </div>

        <div className="d-flex gap-2 justify-content-center">
          <button onClick={() => handleCounter('dec')} className="btn btn-outline-light px-3">➖ Dec</button>
          <button onClick={() => handleCounter('reset')} className="btn btn-danger px-3">🔄 Reset</button>
          <button onClick={() => handleCounter('inc')} className="btn btn-success px-3">➕ Inc</button>
        </div>

      </div>
    </div>
  );
}

export default App;
import React from 'react';
import Welcome from './Welcome';
const students = ['Deepak', 'Ravi'];

function App() {
  return (
    <div className="App">
      <h1>Student Dashboard</h1>
      {students.map((student, index) => (
        <Welcome key={index} name={student} />
      ))}
    </div>
  );
}

export default App;

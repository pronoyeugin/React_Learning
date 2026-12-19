import React from 'react';
import './App.css'
import User from "./components/User"

function App() {
  
  return (
    <>
      <div className="component-section">
        <h5>React TypeScript</h5>
      </div>
    
      <div className="component-section">
        <User name="Pronoy Eugin Khalko" age={28} isRegistered={true} />
        <User name="John Doe" age={40} isRegistered={false} />
      </div>
      
      
    </>
  )
}

export default App

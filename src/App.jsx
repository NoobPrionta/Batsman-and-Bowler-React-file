//  import { useState } from 'react'
import Counter from './counter';
import Batsman from './batsman';
import './App.css'
// import Batsman from './batsman';

function App() {
  
  function handleClick(){
    alert('I am clicked');
  }
  const handleClick2 = () =>{
    alert('clicked 2');   //arrow function
  }
  const handleAdd5 = (num) =>{
    const newNum = num + 5 ;
    alert (newNum);
  }
  return (
    <>
      <section id="center">
        
        <div>
          <h3>Get started</h3>
          <Batsman></Batsman>
        <Counter></Counter>
        {/* <Batsman></Batsman> */}


          {/* <button onClick="handleClick()">Click me</button> */}
          <button onClick={handleClick}>Click me</button>
          <button onClick={handleClick2}>Click me 2</button>

          <button onClick={() => handleAdd5(10)}>Click add 5</button>
          
        </div>
        
      </section>
    </>
  )
}

export default App

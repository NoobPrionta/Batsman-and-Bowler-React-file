//  import { useState } from 'react'
import Users from './users';
import Counter from './counter';
import Batsman from './batsman';
import './App.css'
import { Suspense } from 'react';
import Friends from './Friends';
// import Batsman from './batsman';


const fetchUsers  = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())

const fetchFriends = async() =>{
  const res =  await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json();
}


function App() {
  const friendsPromise =fetchFriends();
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
          <Suspense fallback={<h3>Loading...</h3>}>
            <Users fetchUsers={fetchUsers}></Users>
          </Suspense>
          <Suspense fallback={<h3>Friends are coming for treat</h3>}>
            <Friends friendsPromise={friendsPromise}></Friends>
          </Suspense>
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

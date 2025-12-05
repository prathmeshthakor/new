import React from 'react'

const Greeting = (q) => {
  return (
    <div>
        <h1>My name is {q.studentname}</h1>
        <p>My Age is {q.age}</p>
        <p>i am studying in class {q.class}</p>
      
    </div>
  )
}

export default Greeting

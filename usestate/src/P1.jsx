import React, { useState } from 'react'

const P1 = () => {
  const [count, setCount] = useState(0)


  return (
    <div>
      <h1>counter:{count}</h1>
      <button onClick={() => setCount(count + 10)}>+</button>
      <button onClick={() => setCount(count - 10)}>-</button>

    </div>
  )
}

export default P1

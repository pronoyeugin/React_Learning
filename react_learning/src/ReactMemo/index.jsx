import React,{useState} from 'react'
import Message from '../components/Message'

const ReactMemo = () => {
  const [count, setCount] = useState(0)
  console.log('ReactMemo component rendered');

  return (
    <>
    
      <h5>React Memo Example</h5>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <Message numberOfMessage={count} />

    </>
  )
}

export default ReactMemo;

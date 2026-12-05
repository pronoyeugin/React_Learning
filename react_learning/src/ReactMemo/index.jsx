import React,{useState, useCallback} from 'react'
import Message from '../components/Message'

const ReactMemo = () => {
  const [count, setCount] = useState(0)
  const [toggle, setToggle] = useState(false)
  console.log('ReactMemo component rendered');

  const handleIncrementMessage = useCallback(() => {
    setCount(count + 1)
  }, [count])

  return (
    <>
      <h5>React Memo Example</h5>
      {toggle? 'On' : 'Off'}
      <button onClick={() => setToggle(!toggle)}>Toggle</button>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <Message numberOfMessage={count} onHandleIncrement={handleIncrementMessage}   />

    </>
  )
}

export default ReactMemo;

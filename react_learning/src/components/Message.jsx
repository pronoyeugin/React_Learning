import React,{memo, useMemo} from 'react'

const Message = ({numberOfMessage, onHandleIncrement}) => {
  console.log('Message component rendered');

  // let number = 0
  // for(let index = 0; index < 5000000000; index++){
  //   number++
  // }

  //use Memo Hook
  const calculateNumber = useMemo(() => {
    let number = 0;
    for (let index = 0; index < 5000000000; index++) {
      number++;
    }
    return number;
  }, []);

  return (
    <div>
      <h2>Number: {calculateNumber}</h2>
      <p>Send {numberOfMessage} Messages</p>
      <button onClick={onHandleIncrement}>Increment Message Number</button>
      <p><strong>When To use React Memo </strong></p>
      <span> <strong>Learn More:</strong> https://dmitripavlutin.com/use-react-memo-wisely/</span>
    </div>
  )
};

export default memo(Message);

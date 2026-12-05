import React,{memo} from 'react'

const Message = ({numberOfMessage, onHandleIncrement}) => {
  console.log('Message component rendered');
  return (
    <div>
      <p>Send {numberOfMessage} Messages</p>
      <button onClick={onHandleIncrement}>Increment Message Number</button>
      <p><strong>When To use React Memo </strong></p>
      <span> <strong>Learn More:</strong> https://dmitripavlutin.com/use-react-memo-wisely/</span>
    </div>
  )
};

export default memo(Message);

import React,{memo} from 'react'

const Message = ({numberOfMessage}) => {
  console.log('Message component rendered');
  return (
    <div>
      <p>Send {numberOfMessage} Messages</p>
      <p><strong>When To use React Memo </strong></p>
      <span> <strong>Learn More:</strong> https://dmitripavlutin.com/use-react-memo-wisely/</span>
    </div>
  )
};

export default memo(Message);

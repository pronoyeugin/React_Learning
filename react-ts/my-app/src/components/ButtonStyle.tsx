import React, { CSSProperties } from 'react';


type ButtonStyleProps = {
    BtnStyle : CSSProperties
};

const ButtonStyle = (props: ButtonStyleProps) => {
  return (
    <div style={props.BtnStyle}>
      Button Style
    </div>
  )
}

export default ButtonStyle

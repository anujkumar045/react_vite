import React from "react";


const Card = (props) => {
  return (
    <div className="parent">
        <img src={props.img} />
        <h2>{props.user}</h2>
        <p>Hello </p>
    </div>
  );
}

export default Card;
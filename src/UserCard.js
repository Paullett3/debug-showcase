/* FILE: src/UserCard.js */
import React from 'react';

const UserCard = (props) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
      {/* BUG 1 TARGET: This component expects 'props.name' */}
      <h3>User: {props.name}</h3> 
      <p>Role: Developer</p>
    </div>
  );
};

export default UserCard;
import React from 'react'
import { useState, useEffect } from 'react'
const UserDetails="https://jsonplaceholder.typicode.com/posts";
const FetchData = () => {
    const [users, setUsers] = useState([]);
  const UserHandler=async()=>{
        const response=await fetch(UserDetails);
        const data=await response.json();
        setUsers(data);
    };
    useEffect(()=>{
 
        UserHandler();
    },[]);
    console.log(users);
  return (          
    <div>
      {users.map((item)=>{
        return(
            <div className="usersection">
                <h2 style={{color:"red"}}>{item.title}</h2>
                <h3 style={{color:"blue"}}>{item.body}</h3>
                </div>
        )
        })  }
    </div>
  )
};

export default FetchData;

import React from 'react'
import Products from './Products'
// const prodducts=[ "mobile","laptop","camera","watch","shoe","shirt","pant","bag","headphone","earphone"]
// function Main({getprops,name}) {
function Main(props) {
  return (
    <div>
        {<p>the products are fron appjs</p>}
        <Products/>
      {props.getprops.map((product,index)=>
        { 
            return <h1 key={index}>{product}</h1>})}    
        
    </div>
  )
}

export default Main

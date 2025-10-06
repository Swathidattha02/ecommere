// import logo from './logo.svg';
// import './App.css';
// import First from './First';



// import React from 'react';
// import ForgotPassword from './ForgotPassword';

// function App() {
//   return (
//     <div className="App">
//       <ForgotPassword />
//     </div>
//   );
// }

// export default App;

// 

//*****tutorial*****

//rcc
//rfce


//class component
// import React, { Component } from 'react'

// export default class App extends Component {
//     s={
//         email:"swathi123",
//     }
//   render() {
//     return (
//       <div>
//         <h1>jaf afkjanf asfkn {this.s.email}</h1>
//       </div>
//     )
//   }
// }

//functional component
// import React,{useState} from 'react'

// function App() {
//     const [name,setName]=useState("india");
//   return (
//     <div>
//       <h1>hfkjshf hh {name}</h1>
//     </div>
//   )
// }

// export default App
// import React from 'react'

// function App() {
//   const s=[1,2,435,45,2,5]
//   const fil=s.filter(x=>x>2)
//   return (
//     <div>
//       {
//         fil.map(x=><li>{x}</li>)
          
//       }
      
//     </div>
//   )
// }

// export default App


// import React, { Component } from 'react'
// import Display from './Display'

// export default class App extends Component {
//   state={
//     name:"aehfahf"
//   }
//   render() {
//     return (
//       <div>
//         <center>
//           {/* <Display name={this.state.name}/> */}
//           <Display name={this.state.name}/>
//         </center>
//       </div>
//     )
//   }
// }


import React from 'react';
import Main from './props/Main';
const prodducts=[ "mobile","laptop","camera","watch","shoe","shirt","pant","bag","headphone","earphone"]
function App() {
  return (
    <div>
      <Main  getprops={prodducts} name={"xayd"}/>
    {/* <First/> */}
    {/* <HigherOrder/> */}
    {/* <Promises/> */}
    {/* <AsyncAwait/> */}
    {/* <FetchData/> */}
    {/* <Freeccone/> */}

    </div>
  );
}

export default App;


const Register=(apple)=> {
    setTimeout(() => {
        console.log('Register');
        apple()
    },5000);
   
}
const Login=(mango)=> {
    setTimeout(() => {
        console.log('Login');
        mango()
    },3000);
    
}
const ThankYou=()=> {
  setTimeout(() => {
      console.log('ThankYou');
    },1000)
}
Register(function(){
    Login(function(){
        ThankYou();
    });
}
);
//Register(Login(ThankYou));
let register=(abc)=>{  
    console.log("User Registered Successfully");  
    setTimeout(()=>{
        abc();
    },2000);
}
let login=(xyz)=>{
    console.log("User Logged In Successfully");
    setTimeout(()=>{
        xyz();
    },2000);
}

let thankYou=()=>{
    console.log("Thank You for visiting our website");
}
// register(login);
// register(()=>login(thankYou));
// register(()=>login(()=>thankYou()));
register(function(){
    login(function(){
        thankYou();
    });
});
import React from "react";


function Dividing(){

const divide = () =>{

try{

let a=10;
let b=5;

if(b===0){
throw new Error("Cannot divide by zero");


}

let result=a/b;
alert("Result:"+result);


}catch(error){

alert("Error:"+error.message);


}



}; //end of arrow function


return(

<div style={{padding:"40px"}}>

<h2>try-catch Error Handling</h2>

<button onClick={divide}>Divide</button>

</div>

);


}

export default Dividing;
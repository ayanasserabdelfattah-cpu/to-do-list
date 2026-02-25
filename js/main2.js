// var x=5;
// var y=4.5;
// var z="hello";
// var n="6";
// var g="@";
// var t=true;
// var f=false;

// console.log(typeof x);
// console.log(typeof z);
// console.log(typeof n);
// console.log(typeof t);
// console.log(typeof f);


// =======================================================================================================
// =======================================================================================================




// Arrey in Js----------------------------

// var names=["hello",7,5.5,true,"8"];
// console.log(names[2]);
// console.log(names[0]);
// console.log(names[1]+names[2]);
// console.log(names);
// console.log(typeof names);


// ====================================================================================================
// ====================================================================================================



// object in Js----------------------------

// var person={
//     firstName:"aya",
//     lastName:"khan",
//     color:"red",
// }


// console.log(person);
// console.log(typeof person);
// console.log(person.color);
// console.log(person["firstName"]);



// ====================================================================================================
// ====================================================================================================




// function getData ( fname="aya",color="red"){
//     // console.log("my name is" +fname +fname +fname + " and my color is" +color);
//     console.log("my name is" +fname + " and my color is" +color);
    

// }

// getData("sara","black")
// getData()
// getData("ziad","biue")





// ====================================================================================================
// ====================================================================================================


// function getData(){
//     var x=5;
//     var y=3;
//     var z=x+y;
//     return z;
// }

// var w=getData() + 20;
// console.log(w);



// =====================================================================================================
// =====================================================================================================




// IF function in Js----------------------------


// var x=prompt("what is the price of product?");
// var x=null;
// var x=true;
// var x=false;
// var x=["ali","sara","aya"];
// var x=["ali",66,5.5,"true"];
// var x=[66];
// var x={name:"aya",age:"20"};


// if(x<20){
//     alert("cheap");

// }else if(x>20){
//     alert("expensive");


// }else if(x==20){
//     alert("normal");

// }else{
//     alert("not a number");
//     x=prompt("what is the price of product?")

// }




// =========================================================================================================
// =========================================================================================================


function  convertdollar(){
    var dollar=document.getElementById("dollar").value;
    var result=document.getElementById("result");

    // result.innerHTML= dollar * 55;
    // return false;

  if( dollar==""){
    result.innerHTML="Enter Data"
    return false;

  }else if( isNaN(dollar)){
    result.innerHTML="Enter Number No text"
    return false;

  }else if( dollar<0){
    result.innerHTML="Enter Positive Number"
    return false;
  }else if(dollar==0){
     result.innerHTML="Enter Namber Rather then Zero"
    return false;
  }else{
    result.innerHTML= dollar * 55 + "Egyption Pound";
    return false;
  }
  

} 




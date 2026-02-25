// document.querySelector("#red").onclick= function(){
//     document.querySelector("#demo").style.color="red";
// }
// document.querySelector("#green").onclick= function(){
//     document.querySelector("#demo").style.color="green";
// }
// document.querySelector("#blue").onclick= function(){
//     document.querySelector("#demo").style.color="blue";
// }

// ====================================================================================

// document.querySelectorAll("button").forEach(function(item){
//     item.onclick= function(event){
//         document.querySelector("#demo").style.color=event.target.id;
//     }
// })

// ======================================================================================


document.querySelectorAll("button").forEach(function(item){
    item.onclick= function(event){
        document.querySelector("#we").style.color=item.dataset.color;
        document.querySelector("#we").style.textAlign=item.dataset.align;
    }
})


// ======================================================================================================
// ======================================================================================================
// ======================================================================================================

document.querySelector("#myform").addEventListener("submit",function(event){
    
    
        var myworks=document.querySelector("#works").value;
        var result=document.querySelector("#result");

        if(myworks=="")
        {
            alert("Please enter value");
              event.preventDefault();
        }else{
           

        var myli=document.createElement("li");
        myli.innerHTML=myworks;
        result.append(myli);
        document.querySelector("#works").value="";
        event.preventDefault();
     
        }

    })
    















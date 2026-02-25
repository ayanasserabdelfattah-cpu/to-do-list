function getData(){
    var user=document.getElementById("user").value;
    var email=document.getElementById("email").value;
    var pass=document.getElementById("pass").value;
    var confirm=document.getElementById("confirm").value;
    var result=document.getElementById("result");

    result.setAttribute("class","alert alert-danger text-center")
    submit.setAttribute("class","btn btn-danger btn-block")


    if(user=="" && email=="" && pass=="" && confirm==""){

       result.innerHTML="Enter Data"
       return false; 
    }else if(user.length<5 || user.length>15){
        result.innerHTML="Enter 5-15 charcater in name"
         return false; 
    }else if(email.indexOf("@",3) == -1){
        result.innerHTML=" Enter Vaild Email"
         return false; 
    }else if(pass.length<8){
        result.innerHTML="Weak Password"
          return false; 
    }else if(pass != confirm){
        result.innerHTML="matched Password"
         return false; 
    }
        




}



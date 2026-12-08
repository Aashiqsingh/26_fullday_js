function submitHandler(event){
    event.preventDefault();

    let name = document.getElementById("name").value;
    let nameErr = document.getElementById("nameErr");
    
    let nameRegex = /[A-Z]{1}[A-Za-z0-9]+$/;


    if(!name.match(nameRegex))
    {
        
        nameErr.innerHTML = "First letter must be capital.";
        
        
    }
    else{
        nameErr.innerHTML = name;
    }

    

}
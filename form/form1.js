function submitHandler(event){
    event.preventDefault();
    // alert("Form submitted..");

    console.log("Form submitted..");

    let name = document.getElementById("name");

    let ans = document.getElementById("ans");

    ans.innerHTML = name.value;
    ans.innerHTML = "<br>";
    
    
    
}
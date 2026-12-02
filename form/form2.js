const submitHandler = (e)=>{
    e.preventDefault();
    
    let name = document.getElementById("name")
    let nameTxt = document.getElementById("nameTxt");

    if(name.value.length > 3 && name.value.length < 10)
    {
        nameTxt.innerHTML = name.value
    }
    else if(name.value.length <= 0)
    {
        nameTxt.innerHTML = "*Name is required.";
        nameTxt.style.color = "red";
    }
    else{
        nameTxt.innerHTML = "Name should be between 3 to 10..";
    }
    

    let age = document.getElementById("age");
    let ageTxt = document.getElementById("ageTxt");

    if(age.value > 18 && age.value < 60)
    {
        ageTxt.innerHTML = age.value;
    }
    else if(age.value.length == 0)
    {
        ageTxt.innerHTML = "*Age is required.";
        ageTxt.style.color = "red";
    }
    else{
        ageTxt.innerHTML = "Age should be between 18 to 60.";
    }

    let mobile = document.getElementById("mobile");
    let mobileTxt = document.getElementById("mobileTxt");
    

    
    if(mobile.value.length <= 0)
    {
        mobileTxt.innerHTML = "*Number is required.";
        mobileTxt.style.color = "red";
    }
    else if(mobile.value.length != 10)
    {
        mobileTxt.innerHTML = "Number must include 10 digit.";
    }
    else{
        mobileTxt.innerHTML = mobile.value
    }

    let dob = document.getElementById("dob");
    let dobTxt = document.getElementById("dobTxt");

    console.log(dob.value);

    if(dob.value.length <= 0)
    {
        dobTxt.innerHTML = "*DOB is required.";
    }

    let date = new Date();
    console.log(date);

    let city = document.getElementById("city");
    console.log(city.value);
    
    
    
    
}
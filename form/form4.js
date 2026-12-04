const submitHandler = (event)=>{
    event.preventDefault();
    const mobile = document.getElementById("mobile");

    let mobileRegex = /[6-9]{1}[0-9]{9}$/;
    let mobileErr = document.getElementById("mobileErr");

    if(mobile.value.match(mobileRegex))
    {
        mobileErr.innerHTML = "Valid..";
    }
    else{
        mobileErr.innerHTML = "Not valid..";
    }

    let email = document.getElementById("email")
    let emailErr = document.getElementById("emailErr")

    // aashiqsingh56789@gmail.com

    let emailRegex = /[a-z]+[a-z0-9]+.@[a-z]+\.[a-z]+$/;

    if(email.value.match(emailRegex))
    {
        emailErr.innerHTML = "valid..";
    }
    else{
        emailErr.innerHTML = "Invalid..";
    }

    let pass = document.getElementById("pass");
    let passErr = document.getElementById("passErr");

    //$Aashiq@6354
    let passRegex = /^\$[A-Za-z]+[A-Z]{1}[abc]+@[0-9]{1}$/;

    // const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;

    if(pass.value.match(passRegex))
    {
        passErr.innerHTML = "valid..";
    }
    else{
        passErr.innerHTML = "Invalid..";
    }
}
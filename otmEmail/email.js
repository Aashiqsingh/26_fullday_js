const submitHandler = ()=>{
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let password = document.getElementById("password").value;
    let age = document.getElementById("age").value;

    localStorage.setItem("email",email.value);
    localStorage.setItem("pass",password);
    

    let otp = Math.floor(Math.random() * 9000 + 1000);
    localStorage.setItem("otp",otp);

    let params = {
        name:name.value,
        email:email.value,
        otp:otp
    }

    let serviceId = "service_s2im8hj";
    let templateId = "template_sl3zrb9";

    emailjs.send(serviceId,templateId,params).then(()=>{
        alert("Email sent successfully");
        location.href = "./login.html";

    }).catch((err)=>{
        console.log(err);
        
    })

}

const login = ()=>{
        let loginEmail = document.getElementById("loginEmail").value;
        let loginPass = document.getElementById("loginPass").value;
        let loginOtp = document.getElementById("loginOtp").value;

        let email = localStorage.getItem("email");
        let pass = localStorage.getItem("pass");
        let otp = localStorage.getItem("otp");

        if(loginEmail == email && loginPass == pass && loginOtp == otp){
            alert("Login Successfully..");
        }
        else{
            alert("Invalid credentials");
        }
}
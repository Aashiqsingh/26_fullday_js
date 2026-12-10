function submitHandler(event)
{
    event.preventDefault();

    let email = document.getElementById("email").value;
    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    console.log(name);
    console.log(email);
    console.log(message);

    const params = {
        name:name,
        email:email,
        message:message
    }

    let serviceId = "service_0zlet0k";
    let templateId = "template_sl3zrb9";
    emailjs.send(serviceId,templateId,params).then(()=>{
        console.log("Email sent successfully");
    }).catch((error)=>{
        console.log(error);
    })
    
    
}
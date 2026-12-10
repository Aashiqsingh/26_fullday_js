const setDetails = ()=>{
    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let age = document.getElementById("age");

    console.log(name.value);
    console.log(age.value);
    console.log(email.value)
    
    
    



    // localStorage.setItem("name",name.value);
    // localStorage.setItem("email",email.value);
    // localStorage.setItem("age",age.value)

  
 let users = JSON.parse(localStorage.getItem("users")) || [];

 console.log(users);
 
    // console.log(name.value + email.value + age.value);
    let user = {
        name:name.value,
        age:age.value,
        email:email.value
    }
    users.push(user);
    localStorage.setItem("users",JSON.stringify(users))

    // console.log(user);

    

    // location.href = "../localstorage2.html"
    
}

const getDetails = ()=>{

    let name = localStorage.getItem("name");
    let email = localStorage.getItem("email");
    let age = localStorage.getItem("age");

    let ans = document.getElementById("ans")

    // ans.innerHTML = name + " " + email + " " + age
    let user = {
        name:name,
        age:age,
        email:email
    }
    // console.log(user);
    let abc = JSON.stringify(user)
    ans.innerHTML = abc;

    console.log(abc[0]);
    
    

    
}

const clearData = ()=>{

    localStorage.removeItem("name");

    localStorage.clear();
}
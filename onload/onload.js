
let body = document.getElementById("body")

const green = ()=>{
    body.style.backgroundColor = "green";



    setTimeout(()=>{
        red();
    },2000);
}

const red = ()=>{
    body.style.backgroundColor = "red";

    setTimeout(()=>{
        blue();
    },2000);
}

const blue = ()=>{
    body.style.backgroundColor = "blue";

    setTimeout(()=>{
        green();
    },2000);
}
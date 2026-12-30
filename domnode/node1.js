const CreateElement = ()=>{
let ans = document.getElementById("ans");

    // let h1 = document.createElement("h1");
    // h1.innerHTML = "Hello world..";
    // h1.style.color = "red";
    // h1.style.backgroundColor = "yellow";


    // ans.appendChild(h1);


    // let img = document.createElement("img");
    // // img.setAttribute("src","../image/img2.jpg");
    // img.src = "../image/img2.jpge";
    // img.alt = "Error 404 image not found"
    // img.style.height = "200px";
    // img.style.width = "200px";


    // ans.appendChild(img);


    let link = document.createElement("a");
    link.innerHTML = "Google";
    link.target = "_blank";
    link.style.border = "1px solid black";
    link.style.backgroundColor = "grey";
    link.style.textDecoration = "none";
    link.href = "https://www.google.com";


    let img = document.createElement("img");
    img.src = "../image/img2.jpg";
    img.style.height = "200px";
    img.style.width = "200px";

    ans.appendChild(link);
    ans.appendChild(document.createElement("br"));
    ans.appendChild(img);

}
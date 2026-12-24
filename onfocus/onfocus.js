


const changeTxt = ()=>{
    let txt = document.getElementById("txt");
    // console.log(txt.value);
    if(txt.value.length <= 5)
    {
        document.getElementById("ans").innerHTML = "The number is less than 5";
    }
}
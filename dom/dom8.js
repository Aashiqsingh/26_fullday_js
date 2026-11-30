function changeText(){
    let txt = document.getElementById("txt")
    // console.log(txt.value);
    

    let ans = document.getElementById("ans");

    // if(txt.value.length < 3 && txt.value.length < 10)
    if(txt.value.length < 3 || txt.value.length > 10)
    {
        ans.innerText = "*Name must be gretter than 3.";
        ans.style.color = "red";
        // txt.style.borderColor = "red";
        txt.style.outlineColor = "red"
    }
    else{
        ans.innerHTML = "Correct.";
        ans.style.color = "green"
        txt.style.outlineColor = "green"

    }


    // ans.innerHTML = txt.value;
}
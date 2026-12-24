let hour = document.getElementById("hour");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

let hours = 0;
let mins = 0;
let secs = 0;

const Restart = ()=>{
    secs++;
    
    if(secs == 60)
    {
        secs = 0;
        mins++;
    }
    else if(mins == 60)
    {
        mins = 0;
        hours++;
    }

    hour.innerHTML = hours < 10 ? "0" + hours : hours;
    min.innerHTML = mins < 10 ? "0" + mins : mins;
    sec.innerHTML = secs < 10 ? "0" + secs : secs;
    
}

var x;
const start = ()=>{
    
    x = setInterval(()=>{
        Restart();
    },1000);
    
}

const stop = ()=>{
    clearInterval(x);
}

const reset = ()=>{
    clearInterval(x);
    secs = 0;
    mins = 0;
    hours = 0;

    sec.innerHTML = secs < 10 ? "0" + secs : secs;
    min.innerHTML = mins < 10 ? "0" + mins : mins;
    hour.innerHTML = hours < 10 ? "0" + hours : hours;
}
function updateClock(){

    const now = new Date();

    let h = String(now.getHours()).padStart(2,'0');
    let m = String(now.getMinutes()).padStart(2,'0');
    let s = String(now.getSeconds()).padStart(2,'0');

    document.getElementById("clock").innerHTML =
    `${h}:${m}:${s}`;

    document.getElementById("date").innerHTML =
    now.toDateString();
}

setInterval(updateClock,1000);
updateClock();

let seconds = 0;
let timer = null;

function updateStopwatch(){

    seconds++;

    let hrs = Math.floor(seconds/3600);
    let mins = Math.floor((seconds%3600)/60);
    let secs = seconds%60;

    hrs = String(hrs).padStart(2,'0');
    mins = String(mins).padStart(2,'0');
    secs = String(secs).padStart(2,'0');

    document.getElementById("stopwatch").innerHTML =
    `${hrs}:${mins}:${secs}`;
}

function startStopwatch(){
    if(timer===null){
        timer = setInterval(updateStopwatch,1000);
    }
}

function pauseStopwatch(){
    clearInterval(timer);
    timer = null;
}

function resetStopwatch(){
    clearInterval(timer);
    timer = null;
    seconds = 0;

    document.getElementById("stopwatch").innerHTML =
    "00:00:00";
}
const startStopBtn = document.querySelector('#startstopbtn');
const resetBtn = document.querySelector('#resetbtn');
const flag = document.querySelector("#flagicon");
const time = document.querySelector("#timer");
const laps = document.querySelector("#laps");

let seconds = 0;
let minutes =0;
let hours = 0;

let leadingSeconds = 0;
let leadingMinutes = 0;
let leadingHours = 0;

let timerInterval = null;
let timerStatus = "stopped";


function stopWatch(){

    seconds++;
    if(seconds == 60){
        seconds = 0;
        minutes++;
    
    if(minutes == 60){
        minutes = 0;
        hours++;
    }}

    if(seconds< 10){
        leadingSeconds = "0" + seconds.toString();
    }else{
        leadingSeconds = seconds;
    }
    if(minutes< 10){
        leadingMinutes = "0" + minutes.toString();
    }else{
        leadingMinutes = minutes;
    }
    if(hours< 10){
        leadingHours = "0" + hours.toString();
    }else{
        leadingHours = hours;
    }

    let displayTimer = document.getElementById("timer").innerText = 
    leadingHours + ":" + leadingMinutes + ":" + leadingSeconds;
}

// window.setInterval(stopWatch, 1000);

startStopBtn.addEventListener("click", function(){
    if(timerStatus == "stopped"){
        timerInterval = window.setInterval(stopWatch, 1000);
        document.getElementById("startstopbtn").innerHTML = `<i class =
        "fa-solid fa-pause" id="pause"></i>`;
        timerStatus = "started";
    }else{
        window.clearInterval(timerInterval);
        document.getElementById("startstopbtn").innerHTML = `<i class =
        "fa-solid fa-play" id="play"></i>`;
        timerStatus = "stopped";
    }
});

resetBtn.addEventListener("click", function(){
    window.clearInterval(timerInterval);
    seconds = 0;
    minutes = 0;
    hours = 0;

    document.getElementById("timer").innerHTML = "00:00:00";
    document.getElementById("laps").innerHTML = "";
    lapCount =1;
});

let lapCount =1;

flag.addEventListener("click", function(){
    let currentTime = time.innerText;
    let flagtext = document.createElement("li");
    flagtext.innerText = "Lap " + lapCount + " : " + currentTime;
    laps.append(flagtext);
    lapCount++;
})
const display = document.querySelector('.time');
const startBtn = document.querySelector('.btn-play');
const pauseBtn = document.querySelector('.btn-pause');
const stopBtn = document.querySelector('.btn-stop');
const resetBtn = document.querySelector('.btn-reset');

let [seconds, minutes, hours] = [0,0,0];
let timer = null;

function stopwatch(){
    seconds++;
    if(seconds == 60){
        seconds = 0;
        minutes++;
        if(minutes == 60){
            minutes = 0;
            hours++;
        }
    }

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;


    display.innerHTML = h + ":" + m + ":" + s; 
}


startBtn.addEventListener('click', ()=> {
    if(timer !== null){
        clearInterval(timer);
    }
    timer = setInterval(stopwatch, 1000);
})

pauseBtn.addEventListener('click', ()=> {
    clearInterval(timer);
    display.style.color = "rgb(246, 7, 127)";
})

resetBtn.addEventListener('click', ()=> {
    clearInterval(timer);
    [seconds, minutes, hours] = [0,0,0];
    display.innerHTML = "00:00:00";
});
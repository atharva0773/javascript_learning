// let time =  Date.now();
// let hours= new Date().getHours();
// let minutes= new Date().getMinutes();
// let seconds= new Date().getSeconds();
// let miliseconds= new Date().getMilliseconds();
// console.log( `${hours}:${minutes}:${seconds}:${miliseconds}`);


const display = document.getElementById("display");
let timer = null;
let startTime = 0;
let passedTime = 0;
let stopwatchRunning = false;

function start() {
  if (!stopwatchRunning) {
    startTime = Date.now() - passedTime;
    timer = setInterval(update, 10);
    stopwatchRunning = true;
}
}

function stop() {
    if (stopwatchRunning) {
        
        clearInterval(timer);
        passedTime = Date.now() - startTime;
        stopwatchRunning = false;
        
  }
}

function reset() {
  clearInterval(timer);
  startTime = 0;
  passedTime = 0;
  stopwatchRunning = false;
  display.textContent = "00:00:00:00";
}

function update() {
  const currentTime = Date.now();
  passedTime = currentTime - startTime;

//  let millisec = Math.floor((passedTime % 1000) / 10);
//   let seconds =Math.floor(passedTime/(1000));
//   let minutes = Math.floor(seconds/60);
//   let hours = Math.floor(minutes/60);



  
  
  
    let hours = Math.floor(passedTime / (1000 * 60 * 60));
    let minutes = Math.floor((passedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((passedTime / 1000) % 60);
    let millisec = Math.floor((passedTime % 1000) / 10);


  hours = String(hours).padStart(2, "0");
  minutes = String(minutes%60).padStart(2, "0");
  seconds = String(seconds%60).padStart(2, "0");
  millisec = String(millisec).padStart(2, "0");

  display.textContent = `${hours}:${minutes}:${seconds}:${millisec}`;
}
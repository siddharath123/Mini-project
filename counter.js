let miliSecond = document.querySelector('#miliseconds')
let  minutes = document.querySelector('#minutes')
let seconds = document.querySelector('#seconds')
let start = document.querySelector("#start")
let stop = document.querySelector("#stop")
let restart = document.querySelector("#restart")
let countSec;



start.addEventListener(('click') ,function(){
  clearInterval(countSec)
   countSec = setInterval(()=>{

     let ms = Number(miliSecond.innerText)
    let sec =Number (seconds.innerText) ;
    let min = Number(minutes.innerText)
     ms++
  if(ms === 100){
    ms = 0;
    sec++;
  }
  if(sec == 60){
    sec= 0
    min++
  }

      // UI update (2-digit format)
      miliSecond.innerText = ms < 10 ? "0" + ms : ms;
    seconds.innerText = sec < 10 ? "0" + sec : sec;
    minutes.innerText = min < 10 ? "0" + min : min;

}, 10)
})

stop.addEventListener(('click'), ()=>{
  clearInterval(countSec)
})

// reset button

restart.addEventListener(('click') , ()=>{
  clearInterval(countSec)
    seconds.innerText = 0
    minutes.innerText = 0;
    miliSecond.innerText = 0;
})





const min = document.getElementById("min");
const sec = document.getElementById("sec");
const milli = document.getElementById("milli");
let min1 = 0;
let sec1 = 0;
let milli1 = 0;
const startbt = document.getElementById("start");
const stopbtn = document.getElementById("stop");
const resetbtn = document.getElementById("reset")
startbt.addEventListener("click", function () {
    timer = true;
    newfunc()
});
stopbtn.addEventListener("click", newfunc2);
resetbtn.addEventListener("click", newfunc3)
let starttimer;
let txt = "";
function newfunc() {
    starttimer = setInterval(function () {
        if (timer) {
            milli1++
        }
        if (milli1 == 100) {
            sec1++
            milli1 = 0
        }
        if (sec1 == 60) {
            min1++
            sec1 = 0
        }

        min.innerHTML = padnumfun(min1)
        sec.innerHTML = padnumfun(sec1)
        milli.innerHTML = padnumfun(milli1)

    }, 1)
}
function newfunc2() {
    timer = false;
    clearInterval(starttimer);
}
function newfunc3() {
    timer = false;
    clearInterval(starttimer)
    min1 = 0;
    sec1 = 0;
    milli1 = 0;
    min.innerHTML = padnumfun(min1)
    sec.innerHTML = padnumfun(sec1)
    milli.innerHTML = padnumfun(milli1)
}
function padnumfun(num){
    if(num<10){
        return '0'+num
    }
    else{
        return num
    }
}





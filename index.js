function currentClock(){
    let now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();




    if (h<10) h="0"+h;
    if (m<10) m="0"+m;
    if (s<10) s="0"+s;

    const timeString = h + ":" + m +":" + s ;
    document.getElementById("clock").textContent = timeString ;

}

setInterval(currentClock ,1000);
currentClock();
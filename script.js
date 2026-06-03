function updateClock() {
    let now = new Date();

    let hours = now.getHours();
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("clock").innerHTML =
        String(hours).padStart(2, '0') + ":" +
        minutes + ":" + seconds;

    let greeting = "";

    if(hours < 12){
        greeting = "Good Morning";
    }
    else if(hours < 18){
        greeting = "Good Afternoon";
    }
    else{
        greeting = "Good Evening";
    }

    document.getElementById("greeting").innerHTML = greeting;
}

setInterval(updateClock, 1000);
updateClock();

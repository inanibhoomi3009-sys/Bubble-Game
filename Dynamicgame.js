
        var timer;
        var count=0;
        var key;
        var bubbleCount = 0;
        let speed = 2000; // starting speed (2 seconds)
        let gameInterval;
        function start() {
            gameInterval = setInterval(TimerCounter, 2000);

        }
function updateSpeed(){

    clearInterval(gameInterval);

    gameInterval = setInterval(TimerCounter, speed);
}
        function TimerCounter() {

bubbleCount++;

if (bubbleCount > 15) {
    clearInterval(timer);
    alert("Game Over");
    return;
}
            let t1 = document.createElement("div");
            t1.className = "box";
            

            var min = 0;
            var max = 50;
            var position = Math.floor(Math.random() * (max - min) + min);
            t1.style.left = position + "%";

            //   var min =0;
            // var max =50;
            // var position = Math.floor(Math.random() * (max - min) + min);
            // t1.style.top = position + "%";
            t1.style.top = "50%";
t1.style.transform = "translateY(-50%)";
            var mincolor = 000000;
            var maxcolor = 999999;
            var colors = Math.floor(Math.random() * (maxcolor - mincolor) + mincolor);
            t1.style.backgroundColor = "#" + colors;

            //  let randomNum=Math.floor((Math.random()*100)+1);
            //  t1.innerHTML=randomNum;

             let chars = "abcdefghijklmnopqrstuvwxyz";
             let randomChar =chars[ Math.floor(Math.random()*chars.length)];
             t1.innerHTML=randomChar;
document.addEventListener("keydown", function (event) {

    if (event.key.toLowerCase() === randomChar.toLowerCase()) {

let popSound = new Audio("audio.mp3");
popSound.play();

        count++;
        bubbleCount--;

        document.getElementById("score").innerHTML =
            "Score : " + count;
if(count % 5 === 0 && speed > 500){

    speed -= 200;

    updateSpeed();
}
        t1.remove();
    }
});
            //  t1.innerHTML=count;
           



document.body.appendChild(t1);
    
           
         
        }
        function restartGame(){

    clearInterval(timer);

    document.querySelectorAll(".box").forEach(function(b){
        b.remove();
    });

    bubbleCount = 0;
    count = 0;

    document.getElementById("score").innerHTML =
    "Score : 0";

    start();
}

    
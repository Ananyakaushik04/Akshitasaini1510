// DECLARING GLOOBAL VARIABLES
score = 0;
cross = true;
let gm = document.querySelector(".music")
gm.loop = true;
setTimeout(() => {
gm.play();
}, 1000);
let jumpSound = new Audio("track1.mp3");
let stepSound = new Audio("st1-footstep-sfx-323053.mp3");
let over = new Audio("track2.mp3");
let princess = document.querySelector(".princess");

// PRINCESS MOVEMENT LOGIC
document.onkeydown=function(e){
    console.log("Key code is: ", e.keyCode)
    // JUMP
    if(e.keyCode === 38){
    princess.classList.add("animatePrincess1");
setTimeout(()=>{
    princess.classList.remove("animatePrincess1")},700)
    jumpSound.play()
    }
    // MOVE FORWARD
    if(e.keyCode === 39){
        let princessX = parseInt(window.getComputedStyle(princess, null).getPropertyValue("left"));
        princess.style.left = princessX + 300+"px";
        princess.style.backgroundImage = 'url("char1.png")'
        stepSound.play();
    }
    // MOVE BACKWARD
    if(e.keyCode===37){
        let princessX = parseInt(window.getComputedStyle(princess,null).getPropertyValue("left"))
        princess.style.left = princessX-112+"px";
        princess.style.backgroundImage = 'url("char.png")'
        stepSound.play();
    }
}
// GAME OVER LOGIC 
setInterval(()=>{
     let princess = document.querySelector(".princess");
    let obstacle = document.querySelector(".obstacle");
     let gameOver = document.querySelector(".gameOver");
     let px = parseInt(window.getComputedStyle(princess, null).getPropertyValue("left"));
     let py=parseInt(window.getComputedStyle(princess,null).getPropertyValue("top"));

     let ox = parseInt(window.getComputedStyle(obstacle,null).getPropertyValue("left"));
    let oy=parseInt(window.getComputedStyle(obstacle,null).getPropertyValue("top"));

     let offsetx = Math.abs(px-ox);
     let offsety = Math.abs(py-oy);
// IF GAME OVER
   if (offsetx < 140 && offsety < 300) {
    gameOver.style.visibility = "visible";
    obstacle.style.animation = "none";
    obstacle.classList.remove("obstacleani");

    gm.pause();
    gm.currentTime = 0;

    over.play();
        princess.classList.add("fall");
        setTimeout(()=>{
        princess.classList.remove("fall");
        princess.style.bottom = -285+"px";
        },2000)
        
     }
    //  FOR UPDATING SCORE IN CASE OF SMOOTH PLAY
     else if(offsetx < 200 && cross){
        score+=1;
        updateScore(score);
        cross = false;
        setTimeout(()=>{
        cross = true;
        },1000);
        
        setTimeout(()=>{ 
        let anidur =parseFloat(window.getComputedStyle(obstacle,null).getPropertyValue("animation-duration"));
        let newDur = anidur - 0.1;
        obstacle.style.animationDuration = newDur + "s";
        },500);
     }
},100)
// GAME OVER LOGIC END

// UPDATING AND DISPLAYING CURRENT SCORE
   let scoreCount = document.querySelector(".scoreCount");
function updateScore(score){
    scoreCount.innerHTML="Your Score: "+score;
}

// CHANGING BACKGROUND IMAGE
let bg = document.querySelector(".gameContainer")
bg.style.transition = "background-image 1s ease-in-out";
setTimeout(()=>{

bg.style.backgroundImage='url("download.jpg")'
},12000)

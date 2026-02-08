const music=document.getElementById("bgMusic");
let current=1;

function nextScreen(){
    if(current===1){
        music.volume=0.4;
        music.play();
    }
    document.getElementById("screen"+current).classList.remove("active");
    current++;
    document.getElementById("screen"+current).classList.add("active");
}

function accept(){
    document.getElementById("screen3").classList.remove("active");
    document.getElementById("screen4").classList.add("active");
    createHearts();
}

function createHearts(){
    const container=document.querySelector(".hearts");
    for(let i=0;i<30;i++){
        const heart=document.createElement("span");
        heart.innerHTML="❤️";
        heart.style.left=Math.random()*100+"%";
        heart.style.animationDuration=3+Math.random()*3+"s";
        heart.style.fontSize=14+Math.random()*20+"px";
        container.appendChild(heart);
        setTimeout(()=>{
            heart.remove();
        },5000);
    }
}
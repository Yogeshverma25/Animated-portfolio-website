const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true 
});

let menu=document.querySelector("#menu")
let menu1=document.querySelector("#menu-p1")
let menu2=document.querySelector("#menu-p2")
let menu3=document.querySelector("#menu-p3")
let navM=document.querySelector("#nav-M");
let talk=document.querySelector("#talk");
let body=document.querySelector("body");
let End=document.querySelector("#End-footer")

menu.onclick=()=>{
    navM.style.paddingLeft="0vw";
    menu.style.display="none";
    menu1.style.display="inline";
    menu2.style.display="inline";
    menu3.style.display="inline";
}

menu1.addEventListener("dblclick",()=>{
    navM.style.paddingLeft="36vw";
    navM.style.paddingLeft="0vw";
    menu1.style.display="none";
    menu2.style.display="none";
    menu3.style.display="none";
    menu.style.display="inline";
})

menu2.addEventListener("dblclick",()=>{
    navM.style.paddingLeft="36vw";
    menu1.style.display="none";
    menu2.style.display="none";
    menu3.style.display="none";
    menu.style.display="inline";
})

menu3.addEventListener("dblclick",()=>{
    navM.style.paddingLeft="36vw";
    menu1.style.display="none";
    menu2.style.display="none";
    menu3.style.display="none";
    menu.style.display="inline";

})

menu3.addEventListener("click",()=>{
    prompt("Do you want to access the work page?")
})

talk.onclick=()=>{
    prompt("Wanna you Talk to me?");
}


let minicircle=document.querySelector(".minicircle");

function minicirclemove(){
    window.addEventListener("mousemove",function(dets){
        minicircle.style.transform=`translate(${dets.clientX}px ,${dets.clientY}px)`;
    })
}


minicirclemove();


color="brown";
let mode=document.querySelector(".switch");
mode.addEventListener("click",()=>{
    if(color=="brown"){
        color="dark";
        body.style.backgroundColor="black";
        End.style.backgroundColor="black"
        
    }
    else{
        color="brown";
        body.style.backgroundColor="brown";
        End.style.backgroundColor="brown";
    }
    console.log(color);
})


mode.addEventListener("dblclick",()=>{
    alert("If you want to change the mode, please click once only.");
})



// IMAGE ANIMATION-------------
let image=document.querySelectorAll("img")
function imageAnimation(){
    window.addEventListener("mousemove",function(dets){
        // console.log(dets.clientX);
        image.forEach(function(img){
             img.style.transform=`translate(${dets.clientX}px ,${dets.clientY}px)`;
        })
    })
}

imageAnimation();


// let image=document.querySelectorAll("img");
// function imageAnimation(){
//     window.addEventListener("mousemove",function(dets){
//         image.forEach(function(dets){
//             img.style.transform=`translate(${dets.clientX}px,${dets.clientY}px)`
//         })
//     })
// }

// imageAnimation();
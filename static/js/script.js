// ===============================
// Customer Churn Prediction System
// script.js
// ===============================

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// Navbar Shadow on Scroll
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";
        navbar.style.background = "rgba(10,20,40,.90)";

    } else {

        navbar.style.boxShadow = "none";
        navbar.style.background = "rgba(255,255,255,.08)";

    }

});

// Fade Animation
const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(".card,.dashboard-card,.about,.predict-section,.result-card").forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});

// Hover Animation
document.querySelectorAll(".card,.recommend-card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px) scale(1)";

    });

});

// Button Ripple
document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("click",function(e){

        const circle=document.createElement("span");

        const diameter=Math.max(this.clientWidth,this.clientHeight);

        circle.style.width=diameter+"px";
        circle.style.height=diameter+"px";

        circle.style.left=e.offsetX-diameter/2+"px";
        circle.style.top=e.offsetY-diameter/2+"px";

        circle.classList.add("ripple");

        const ripple=this.getElementsByClassName("ripple")[0];

        if(ripple){

            ripple.remove();

        }

        this.appendChild(circle);

    });

});

// Form Validation
const form=document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

let valid=true;

const required=this.querySelectorAll("input[required],select");

required.forEach(input=>{

if(input.value.trim()===""){

valid=false;

input.style.border="2px solid red";

}else{

input.style.border="none";

}

});

if(!valid){

e.preventDefault();

alert("Please fill all required fields.");

return;

}

// Loading Button

const btn=this.querySelector("button");

btn.disabled=true;

btn.innerHTML=`
<i class="fa-solid fa-spinner fa-spin"></i>
 Predicting...
`;

});

}

// Counter Animation
function animateValue(id,start,end,duration){

const obj=document.getElementById(id);

if(!obj) return;

let startTime=null;

function step(timestamp){

if(!startTime) startTime=timestamp;

const progress=Math.min((timestamp-startTime)/duration,1);

obj.innerHTML=Math.floor(progress*(end-start)+start);

if(progress<1){

window.requestAnimationFrame(step);

}

}

window.requestAnimationFrame(step);

}

// Floating Background Particles
const canvas=document.createElement("canvas");

canvas.id="particles";

document.body.prepend(canvas);

const ctx=canvas.getContext("2d");

resize();

window.addEventListener("resize",resize);

function resize(){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

}

const particles=[];

for(let i=0;i<60;i++){

particles.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

r:Math.random()*3+1,

dx:(Math.random()-0.5)*0.4,

dy:(Math.random()-0.5)*0.4

});

}

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height);

particles.forEach(p=>{

ctx.beginPath();

ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

ctx.fillStyle="rgba(79,209,255,.35)";

ctx.fill();

p.x+=p.dx;

p.y+=p.dy;

if(p.x<0||p.x>canvas.width) p.dx*=-1;

if(p.y<0||p.y>canvas.height) p.dy*=-1;

});

requestAnimationFrame(animate);

}

animate();

// Typewriter Effect
const hero=document.querySelector(".hero h1");

if(hero){

const text=hero.innerText;

hero.innerHTML="";

let i=0;

function type(){

if(i<text.length){

hero.innerHTML+=text.charAt(i);

i++;

setTimeout(type,40);

}

}

type();

}

// Scroll To Top Button
const topBtn=document.createElement("button");

topBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

topBtn.id="topButton";

document.body.appendChild(topBtn);

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

console.log("Customer Churn Prediction UI Loaded Successfully");
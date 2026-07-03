console.log("Mudasar Molding Factory Website Started");

/* ==========================
   EMAIL JS
========================== */

emailjs.init("1mxcH9kxKUOKzcizb");


/* ==========================
   COUNTER ANIMATION
========================== */

const counters = document.querySelectorAll(".stat h2");

const counterObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

counters.forEach(counter=>{

const text = counter.innerText;

if(text.includes("+")){

const target = parseInt(text);

counter.innerText = "0";

const updateCounter = ()=>{

let current = parseInt(counter.innerText);

const increment = Math.ceil(target/40);

if(current < target){

counter.innerText = current + increment;

setTimeout(updateCounter,30);

}else{

counter.innerText = target + "+";

}

}

updateCounter();

}

});

counterObserver.disconnect();

}

});

},{threshold:.5});

const heroStats=document.querySelector(".hero-stats");

if(heroStats){

counterObserver.observe(heroStats);

}


/* ==========================
   SCROLL REVEAL
========================== */

const reveals=document.querySelectorAll(".card,.about-image,.about-content");

const revealObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:.2});

reveals.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(60px)";

item.style.transition=".8s ease";

revealObserver.observe(item);

});


/* ==========================
   ACTIVE NAVBAR
========================== */

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

const height=section.clientHeight;

if(window.scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/* ==========================
   SCROLL DOWN BUTTON
========================== */

const arrow=document.querySelector(".scroll-down");

if(arrow){

arrow.addEventListener("click",()=>{

window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

});

}


/* ==========================
   CONTACT FORM
========================== */

const form=document.getElementById("contact-form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

emailjs.send(

"service_ui7sbax",

"template_q0g5x2a",

{

name:document.getElementById("name").value,

email:document.getElementById("email").value,

phone:document.getElementById("phone").value,

message:document.getElementById("message").value

}

)

.then(function(){

alert("✅ Message Sent Successfully!");

form.reset();

})

.catch(function(error){

console.log(error);

alert("❌ Failed to send message.");

});

});

}
const menu=document.querySelector(".menu-toggle");
const nav=document.getElementById("nav-links");

menu.addEventListener("click",()=>{

nav.classList.toggle("active");

});
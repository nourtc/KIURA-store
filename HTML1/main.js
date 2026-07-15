// ============================
// Sticky Header
// ============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.padding = "16px 8%";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";
        header.style.background = "rgba(255,255,255,.96)";

    }else{

        header.style.padding = "22px 8%";
        header.style.boxShadow = "none";
        header.style.background = "rgba(255,255,255,.88)";

    }

});

// ============================
// Fade Animation
// ============================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(sec=>{

    sec.classList.add("hidden");

    observer.observe(sec);

});

// ============================
// Button Ripple Effect
// ============================

const buttons = document.querySelectorAll(".btn-main");

buttons.forEach(btn=>{

btn.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(this.clientWidth,this.clientHeight);

const radius=diameter/2;

circle.style.width=circle.style.height=`${diameter}px`;

circle.style.left=`${e.clientX-this.offsetLeft-radius}px`;

circle.style.top=`${e.clientY-this.offsetTop-radius}px`;

circle.classList.add("ripple");

const ripple=this.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

this.appendChild(circle);

});

});

// ============================
// Smooth Image Hover
// ============================

document.querySelectorAll(".category img").forEach(img=>{

img.addEventListener("mousemove",(e)=>{

const x=e.offsetX/img.clientWidth*100;

const y=e.offsetY/img.clientHeight*100;

img.style.transformOrigin=`${x}% ${y}%`;

});

});

// ============================
// Counter
// ============================

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

counter.innerText="0";

const update=()=>{

const target=+counter.getAttribute("data-target");

const c=+counter.innerText;

const inc=target/120;

if(c<target){

counter.innerText=Math.ceil(c+inc);

setTimeout(update,20);

}else{

counter.innerText=target;

}

}

update();

});

// ============================
// Scroll To Top
// ============================

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.className="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.classList.add("active");

}else{

topBtn.classList.remove("active");

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ============================
// Preloader
// ============================

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

loader.classList.add("hide");

setTimeout(()=>{

loader.remove();

},800);

}

});
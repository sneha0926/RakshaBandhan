// ===========================
// LOADER
// ===========================
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){
        setTimeout(() => {
            loader.classList.add("hide");

            setTimeout(()=>{
                loader.style.display="none";
            },700);

        },2500);
    }

    createFloatingHearts();
    createSparkles();
});


// ===========================
// MUSIC
// ===========================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (music && musicBtn) {

    music.volume = 0.5;

    musicBtn.addEventListener("click", async () => {

        try {

            if (music.paused) {

                await music.play();
                musicBtn.innerHTML = "⏸ Pause Music";

            } else {

                music.pause();
                musicBtn.innerHTML = "▶ Play Music";

            }

        } catch (err) {

            console.log("Music Error:", err);
            alert("Unable to play music. Please check your song.mp3 file.");

        }

    });

}

// ===========================
// FLOATING HEARTS
// ===========================

function createFloatingHearts(){

    const container=document.querySelector(".hearts");

    if(!container) return;

    setInterval(()=>{

        const heart=document.createElement("span");

        heart.className="heart";

        heart.innerHTML="❤";

        heart.style.left=Math.random()*100+"vw";

        heart.style.animationDuration=(5+Math.random()*5)+"s";

        heart.style.fontSize=(15+Math.random()*25)+"px";

        container.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },10000);

    },350);

}



// ===========================
// SPARKLES
// ===========================

function createSparkles(){

    const container=document.querySelector(".sparkles");

    if(!container) return;

    setInterval(()=>{

        const s=document.createElement("span");

        s.className="sparkle";

        s.style.left=Math.random()*100+"vw";

        s.style.top=Math.random()*100+"vh";

        container.appendChild(s);

        setTimeout(()=>{
            s.remove();
        },2500);

    },250);

}



// ===========================
// SLIDESHOW
// ===========================

let currentSlide=0;

const images=[];

for(let i=1;i<=16;i++){

    images.push("assets/images/"+i+".jpg");

}

const slide=document.getElementById("slideImage");

const counter=document.getElementById("counter");

function updateSlide(){

    if(!slide) return;

    slide.style.opacity=0;

    setTimeout(()=>{

        slide.src=images[currentSlide];

        slide.style.opacity=1;

        if(counter){

            counter.innerHTML=(currentSlide+1)+"/16";

        }

    },250);

}

function nextSlide(){

    currentSlide++;

    if(currentSlide>=images.length){

        currentSlide=0;

    }

    updateSlide();

}

function prevSlide(){

    currentSlide--;

    if(currentSlide<0){

        currentSlide=images.length-1;

    }

    updateSlide();

}

const nextBtn=document.getElementById("nextBtn");
const prevBtn=document.getElementById("prevBtn");

if(nextBtn){

nextBtn.addEventListener("click",nextSlide);

}

if(prevBtn){

prevBtn.addEventListener("click",prevSlide);

}

setInterval(()=>{

    nextSlide();

},4500);



// ===========================
// TYPEWRITER LETTER
// ===========================

const letter=`Annaya Happy Raksha Bandhan!
Thanks for always being there for me, for protecting me, and for being my best friend.
ehh surprise ni ela feel avuthavo naku telidhu but chala kastapadi chesanu.
And sorry annaya ninnu chala sarlu badha pettanu arichanu ayina kuda prathi sari nannu ardham chesukunnavu.
Life lo enni problems ochina kuda appudu neethone untanu promise.
Serious ga nannu oka chinna pilla laga chusukuntavu ardham chesukuntavu support chesthavu.
em chesina kuda sare ley ani odhilesthavu.thanks for everything amma.Asalu amma ani ndhuku pilvalai 
anipinchindho kuda telidhu kani pilichanu most precious word for me.Ippude kadhu appatiki chepthanu
ma parents kante kuda nuvve naku ekkuva ala ani vallani thakuva cheyatledhu vallu kuda naku imp ehh.
Nenu alligithe bujjagisthavu chudu adhi naku chala istamm.Sneha ani pilisthe asalu nachadhu pandu or chinnu 
ehh 2 names anthey.Ndhuko telidhu annaya oka day kuda neetho matladakunda undalenu na valla kadhu asalu.
Future lo ila ayithe ela antava emo telidhu telusu lifes lo busy ayipotham ani but still i remember you 
every single day.Naku oka promise chey life lo nannu odhilesi velipovu ani em jarigina kuda.

No matter how much we fight,
you will always be my biggest strength.

Thank you for every smile,
every sacrifice,
and every moment.

I am proud to have you in my life.

Happy Raksha Bandhan ❤️

From
Your Pandu❤️`;

let letterIndex=0;

const letterBox=document.getElementById("letterText");

function typeLetter(){

    if(!letterBox) return;

    if(letterIndex<letter.length){

        letterBox.innerHTML+=letter.charAt(letterIndex);

        letterIndex++;

        setTimeout(typeLetter,40);

    }

}



// ===========================
// TIMELINE ANIMATION
// ===========================

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".timeline-item").forEach(item=>{

observer.observe(item);

});



// ===========================
// RAKHI TYING
// ===========================

const tieBtn=document.getElementById("tieRakhi");

if(tieBtn){

tieBtn.addEventListener("click",()=>{

const rakhi=document.getElementById("rakhi");

rakhi.classList.add("tie");

tieBtn.innerHTML="❤️ Rakhi Tied ❤️";

});

}



// ===========================
// GIFT BOX
// ===========================

const gift=document.getElementById("giftBox");

if(gift){

gift.addEventListener("click",()=>{

gift.classList.add("open");

document.getElementById("giftMessage").style.display="block";

});

}



// ===========================
// CONFETTI
// ===========================

function confetti(){

for(let i=0;i<180;i++){

const c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},6000);

}

}



// ===========================
// FINAL SCREEN
// ===========================

const finalBtn=document.getElementById("finishBtn");

if(finalBtn){

finalBtn.addEventListener("click",()=>{

confetti();

document.getElementById("finalScreen").style.display="flex";

});

}



// ===========================
// SCROLL ANIMATION
// ===========================

const fadeObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("visible");

}

});

});

document.querySelectorAll(".fade").forEach(el=>{

fadeObserver.observe(el);

});



// ===========================
// PARALLAX
// ===========================

window.addEventListener("scroll",()=>{

const y=window.scrollY;

const cover=document.querySelector(".cover");

if(cover){

cover.style.backgroundPositionY=(y*0.4)+"px";

}

});



// ===========================
// BUTTON RIPPLE
// ===========================

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

ripple.classList.add("ripple");

const rect=this.getBoundingClientRect();

ripple.style.left=(e.clientX-rect.left)+"px";
ripple.style.top=(e.clientY-rect.top)+"px";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});
/* ==========================================
   PREMIUM EFFECTS
========================================== */

/* ========= SCROLL PROGRESS BAR ========= */

const progressBar = document.createElement("div");
progressBar.id = "scrollProgress";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const scroll =
        (window.scrollY /
            (document.documentElement.scrollHeight - window.innerHeight)) * 100;

    progressBar.style.width = scroll + "%";

});


/* ========= CURSOR SPARKLES ========= */

document.addEventListener("mousemove", (e) => {

    const sparkle = document.createElement("div");

    sparkle.className = "cursorSparkle";

    sparkle.style.left = e.pageX + "px";
    sparkle.style.top = e.pageY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 700);

});


/* ========= FALLING FLOWERS ========= */

function createFlower() {

    const flower = document.createElement("div");

    flower.className = "flower";

    flower.innerHTML = "🌸";

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.fontSize = (20 + Math.random() * 15) + "px";

    flower.style.animationDuration = (8 + Math.random() * 6) + "s";

    document.body.appendChild(flower);

    setTimeout(() => {

        flower.remove();

    }, 15000);

}

setInterval(createFlower, 1200);


/* ========= LOVE QUOTES ========= */

const quotes = [

    "❤️ A brother is a forever friend ❤️",

    "🌸 Distance never weakens love 🌸",

    "✨ Family is life's greatest gift ✨",

    "💖 Together forever 💖",

    "🎀 My first superhero 🎀"

];

let quoteIndex = 0;

const quoteBox = document.createElement("div");

quoteBox.id = "floatingQuote";

document.body.appendChild(quoteBox);

function changeQuote() {

    quoteBox.innerHTML = quotes[quoteIndex];

    quoteBox.style.opacity = "1";

    setTimeout(() => {

        quoteBox.style.opacity = "0";

    }, 3500);

    quoteIndex++;

    if (quoteIndex >= quotes.length)
        quoteIndex = 0;

}

changeQuote();

setInterval(changeQuote, 5000);


/* ========= FIREWORKS ========= */

function fireworks() {

    for (let i = 0; i < 35; i++) {

        const fire = document.createElement("div");

        fire.className = "firework";

        fire.style.left = Math.random() * window.innerWidth + "px";

        fire.style.top = Math.random() * window.innerHeight + "px";

        document.body.appendChild(fire);

        setTimeout(() => {

            fire.remove();

        }, 1200);

    }

}


/* ========= FINAL CELEBRATION ========= */

const finish = document.getElementById("finishBtn");

if (finish) {

    finish.addEventListener("click", () => {

        fireworks();

        setTimeout(fireworks, 800);

        setTimeout(fireworks, 1600);

        setTimeout(fireworks, 2400);

    });

}


/* ========= AUTO MUSIC AFTER FIRST CLICK ========= */

document.addEventListener("click", () => {

    if (music && music.paused) {

        music.play().catch(() => {});

        if (musicBtn)
            musicBtn.innerHTML = "⏸ Music";

    }

}, { once: true });


/* ========= KEN BURNS EFFECT ========= */

const slideImage = document.getElementById("slideImage");

if (slideImage) {

    setInterval(() => {

        slideImage.animate([

            { transform: "scale(1)" },

            { transform: "scale(1.12)" }

        ], {

            duration: 4500,

            fill: "forwards"

        });

    }, 4500);

}
/* ==========================================================
   PREMIUM CINEMATIC EXPERIENCE
========================================================== */

/* ---------- Welcome Screen Fade ---------- */

const openBtn = document.querySelector(".cover .btn");

if (openBtn) {
    openBtn.addEventListener("click", () => {
        document.querySelector(".cover").animate(
            [
                { opacity: 1, transform: "scale(1)" },
                { opacity: 0.95, transform: "scale(1.03)" }
            ],
            {
                duration: 1200,
                easing: "ease-in-out"
            }
        );
    });
}


/* ---------- Smooth Section Reveal ---------- */

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.animate(
                [
                    {
                        opacity: 0,
                        transform: "translateY(80px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ],
                {
                    duration: 1000,
                    fill: "forwards"
                }
            );

        }

    });

}, {
    threshold: .15
});

document.querySelectorAll("section").forEach(section => {

    revealObserver.observe(section);

});


/* ---------- Floating Balloons ---------- */

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.innerHTML = ["🎈", "💖", "🎀"][Math.floor(Math.random() * 3)];

    balloon.style.left = Math.random() * 100 + "vw";

    balloon.style.fontSize = (28 + Math.random() * 18) + "px";

    balloon.style.animationDuration = (8 + Math.random() * 4) + "s";

    document.body.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, 13000);

}

setInterval(createBalloon, 1800);


/* ---------- Memory Counter ---------- */

let totalPhotos = 16;

const memoryCounter = document.createElement("div");

memoryCounter.id = "memoryCounter";

memoryCounter.innerHTML = "📸 " + totalPhotos + " Beautiful Memories";

document.body.appendChild(memoryCounter);

setTimeout(() => {

    memoryCounter.classList.add("showMemory");

}, 1200);

setTimeout(() => {

    memoryCounter.classList.remove("showMemory");

}, 7000);


/* ---------- Final Celebration ---------- */

const finalScreen = document.getElementById("finalScreen");

if (finalScreen) {

    finishBtn.addEventListener("click", () => {

        const wishes = [

            "Happy Raksha Bandhan ❤️",
            "Forever Together 💕",
            "Best Brother Ever 🌸",
            "Thank You ❤️"

        ];

        let i = 0;

        const interval = setInterval(() => {

            finalScreen.querySelector("h1").innerHTML = wishes[i];

            i++;

            if (i >= wishes.length) {

                clearInterval(interval);

            }

        }, 1800);

    });

}


/* ---------- Floating Stars ---------- */

function createStar() {

    const star = document.createElement("div");

    star.className = "star";

    star.innerHTML = "✨";

    star.style.left = Math.random() * 100 + "vw";

    star.style.top = Math.random() * 100 + "vh";

    document.body.appendChild(star);

    setTimeout(() => {

        star.remove();

    }, 4000);

}

setInterval(createStar, 800);
/* ===========================
   PREMIUM INTRO
=========================== */

const startBtn = document.getElementById("startExperience");

if (startBtn) {

    startBtn.addEventListener("click", async () => {

        const cover = document.querySelector(".cover");

        // Start music
        if (music && music.paused) {

            try {

                await music.play();

                if (musicBtn)
                    musicBtn.innerHTML = "⏸ Pause Music";

            } catch (e) {}

        }

        // Smooth transition
        cover.animate(
            [
                { opacity: 1, transform: "scale(1)" },
                { opacity: 0, transform: "scale(1.08)" }
            ],
            {
                duration: 1200,
                easing: "ease-in-out",
                fill: "forwards"
            }
        );

        setTimeout(() => {

            document.getElementById("gallery")
                .scrollIntoView({
                    behavior: "smooth"
                });

        }, 1100);

    });

}
/* ===========================
   ENVELOPE LETTER
=========================== */

const openLetterBtn = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const letterCard = document.getElementById("letterCard");

if (openLetterBtn) {

    openLetterBtn.addEventListener("click", () => {

        envelope.classList.add("open");

        setTimeout(() => {

            letterCard.style.display = "block";

            openLetterBtn.style.display = "none";

            if (letterBox) {

                letterBox.innerHTML = "";

                letterIndex = 0;

                typeLetter();

            }

        }, 1000);

    });

}
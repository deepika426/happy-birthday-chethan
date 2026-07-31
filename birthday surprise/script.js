// =========================
// Photo Slideshow
// =========================

const photos = [
    "photo1.jpeg",
    "photo2.jpeg",
    "photo3.jpeg",
    "photo4.jpeg",
    "photo5.jpeg",
    "photo6.jpeg",
    "photo7.jpeg",
    "photo8.jpeg",
    "photo9.jpeg",
    "photo10.jpeg",
    "photo11.jpeg",
    "photo12.jpeg",
];


const captions = [
    "❤️ Every memory with you is precious.",
    "🥰 You make every day brighter.",
    "🌸 My favorite place is beside you.",
    "💕 Every smile of yours makes my day.",
    "🤍 Thank you for always being there.",
    "🌍 Every journey is beautiful with you.",
    "✨ You are my happiness.",
    "💖 My favorite person in the whole world.",
    "💑 Together is my favorite place to be.",
    "🌹 I cherish every moment with you.",
    "💝 Thank you for being you.",
    "🎂 Happy Birthday, My Love ❤️"
];

let currentPhoto = 0;

// =========================
// Start Surprise
// =========================

function startSurprise(){

    document.getElementById("welcome").style.display="none";

    document.getElementById("surprise").style.display="block";

    startSlideshow();

    setInterval(createEmoji,250);

}

// =========================
// Slideshow
// =========================

function startSlideshow(){

    const image=document.getElementById("slideImage");

    const caption=document.getElementById("caption");

    image.src=photos[currentPhoto];

    caption.innerHTML=captions[currentPhoto];

    setInterval(()=>{

        currentPhoto++;

        if(currentPhoto>=photos.length){

            currentPhoto=0;

        }

        image.src=photos[currentPhoto];

        caption.innerHTML=captions[currentPhoto];

    },3500);

}

// =========================
// Floating Hearts & Balloons
// =========================

function createEmoji(){

    const emoji=document.createElement("div");

    if(Math.random()>0.5){

        emoji.className="heart";

        emoji.innerHTML="❤️";

    }else{

        emoji.className="balloon";

        emoji.innerHTML="🎈";

    }

    emoji.style.left=Math.random()*100+"vw";

    emoji.style.fontSize=(25+Math.random()*35)+"px";

    emoji.style.animationDuration=(4+Math.random()*5)+"s";

    document.body.appendChild(emoji);

    setTimeout(()=>{

        emoji.remove();

    },9000);

}
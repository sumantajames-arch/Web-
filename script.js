// ===========================
// Random Joke Generator
// ===========================

const jokes = [

"😊 বর্ষা, আজ মন খারাপ করা একদম নিষেধ!",

"🌸 তোমার হাসিটা দেখলেই দিনটা সুন্দর লাগে।",

"😂 একটু হাসো না... পৃথিবীটা আরও সুন্দর লাগবে।",

"🍫 যদি চকলেট না থাকে, তাহলে একটা হাসিই যথেষ্ট।",

"✨ আজকের ছোট্ট মিশন—বর্ষাকে একবার হলেও হাসানো।",

"🌧️ বাইরে যতই বৃষ্টি হোক, তোমার হাসি থাকলে সব ঠিক হয়ে যায়।",

"😄 আয়নায় একবার হাসো... দেখবে সবচেয়ে সুন্দর মানুষটাকেই দেখছ।",

"🙈 আজকের নিয়ম: অন্তত একবার হাসতেই হবে।",

"💖 তুমি হাসলে পুরো দিনটাই ভালো লাগে।",

"🌷 আশা করি এই ছোট্ট সারপ্রাইজটা তোমার ভালো লাগছে।"

];

function generateJoke(){

    const box = document.getElementById("jokeBox");

    const random = Math.floor(Math.random() * jokes.length);

    box.style.display = "block";

    box.innerHTML = `
        <h3>🌸 শুধু তোমার জন্য...</h3>
        <p>${jokes[random]}</p>
    `;

}

// ===========================
// VIP Unlock
// ===========================

function unlockMessage(){

    const box = document.getElementById("surpriseBox");

    box.style.display = "block";

    box.innerHTML = `

<h2>💌 প্রিয় বর্ষা...</h2>

<p>

জানি না আজ তোমার দিনটা কেমন কেটেছে।<br><br>

হয়তো এই ছোট্ট ওয়েবসাইটটা তোমার কাছে খুব সাধারণ লাগবে।<br><br>

তবুও এটা বানানোর সময় একটা কথাই মাথায় ছিল...

যদি এটা তোমার মুখে একটুও হাসি এনে দিতে পারে,
তাহলেই আমার উদ্দেশ্য সফল। ❤️<br><br>

সবসময় নিজের যত্ন নিও...

আর কখনো তোমার সুন্দর হাসিটা হারিয়ে ফেলো না। 🌸<br><br>

ভালো থেকো, বর্ষা...
সবসময়। 💖

</p>

<div class="heart">💖 💖 💖</div>

`;

    box.scrollIntoView({
        behavior:"smooth"
    });

}

// ===========================
// Fade Effect
// ===========================

document.addEventListener("DOMContentLoaded",()=>{

    document.body.style.opacity="0";

    setTimeout(()=>{
        document.body.style.transition="0.8s";
        document.body.style.opacity="1";
    },100);

});

// ===========================
// Floating Title Animation
// ===========================

const title=document.querySelector("h1");

if(title){

setInterval(()=>{

title.style.transform="translateY(-3px)";

setTimeout(()=>{

title.style.transform="translateY(0px)";

},600);

},1500);

}
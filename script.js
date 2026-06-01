// ==========================
// ENVELOPE OPENING
// ==========================

const envelopePage =
document.getElementById("envelopePage");

const mainInvitation =
document.getElementById("mainInvitation");

if(envelopePage){

envelopePage.addEventListener("click",()=>{

envelopePage.style.opacity="0";

setTimeout(()=>{

envelopePage.style.display="none";

mainInvitation.style.display="block";

window.scrollTo({
top:0,
behavior:"smooth"
});

},800);

});

}

// ==========================
// REVEAL DETAILS
// ==========================

const revealBtn =
document.getElementById("revealBtn");

const revealContent =
document.getElementById("revealContent");

if(revealBtn){

revealBtn.addEventListener("click",()=>{

revealContent.style.display="block";

revealBtn.innerHTML =
" Details Revealed ";

revealBtn.disabled=true;

});

}

// ==========================
// COUNTDOWN
// ==========================

const weddingDate =
new Date(
"June 20, 2026 12:00:00"
).getTime();

const countdown =
document.getElementById("countdown");

function updateCountdown(){

const now =
new Date().getTime();

const distance =
weddingDate - now;

if(distance < 0){

countdown.innerHTML =

`
<div class="response-card">

<h3>
 Alhamdulillah
</h3>

<p>
Today Is Our Wedding Day
</p>

</div>
`;

return;

}

const days =
Math.floor(
distance /
(1000*60*60*24)
);

const hours =
Math.floor(
(distance %
(1000*60*60*24))
/
(1000*60*60)
);

const minutes =
Math.floor(
(distance %
(1000*60*60))
/
(1000*60)
);

const seconds =
Math.floor(
(distance %
(1000*60))
/
1000
);

countdown.innerHTML =

`
<div class="timer-box">
${days}
<span>Days</span>
</div>

<div class="timer-box">
${hours}
<span>Hours</span>
</div>

<div class="timer-box">
${minutes}
<span>Minutes</span>
</div>

<div class="timer-box">
${seconds}
<span>Seconds</span>
</div>
`;

}

updateCountdown();

setInterval(
updateCountdown,
1000
);

// ==========================
// RSVP YES
// ==========================

function attend(){

document.getElementById("response")
.innerHTML =

`
<div class="response-card">

<h3>
 Thank You
</h3>

<p>

We are delighted that you
will celebrate this special
day with us.

</p>

<br>

<a
href="https://maps.app.goo.gl/B7AgN14agquKhWHU8?g_st=ipc"
target="_blank"
class="location-btn">

📍 Open Wedding Location

</a>

</div>
`;

}

// ==========================
// RSVP NO
// ==========================

function cantAttend(){

document.getElementById("response")
.innerHTML =

`
<div class="response-card">

<h3>
🤍 Thank You
</h3>

<p>

Your prayers and blessings
mean a lot to us.

May Allah bless you always.

</p>

</div>
`;

}

// ==========================
// SCROLL ANIMATION
// ==========================

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0)";

}

});

},

{
threshold:0.15
}

);

const animatedElements =

document.querySelectorAll(

".gold-frame,.reveal-section,.countdown-section,.rsvp-section,.location-section,.dua-section"

);

animatedElements.forEach(el=>{

el.style.opacity="0";

el.style.transform=
"translateY(40px)";

el.style.transition=
"all 1s ease";

observer.observe(el);

});

// ==========================
// FLOATING TITLE EFFECT
// ==========================

const names =

document.querySelectorAll(
".bride-name,.groom-name"
);

names.forEach(name=>{

name.addEventListener("mouseenter",()=>{

name.style.transform=
"scale(1.03)";

name.style.transition=
".4s";

});

name.addEventListener("mouseleave",()=>{

name.style.transform=
"scale(1)";

});

});

// ==========================
// AUTO FADE REVEAL
// ==========================

window.addEventListener("load",()=>{

document.body.style.opacity="1";

});
console.log("ZOWI Dental Clinic Loaded");const counters=document.querySelectorAll('.counter');

counters.forEach(counter=>{

counter.innerText='0';

const update=()=>{

const target=+counter.getAttribute('data-target');

const c=+counter.innerText;

const increment=target/120;

if(c<target){

counter.innerText=Math.ceil(c+increment);

setTimeout(update,20);

}else{

counter.innerText=target;

}

}

update();

});


const container = document.querySelector(".comparison-container");

const overlay = document.querySelector(".comparison-overlay");

const line = document.querySelector(".comparison-line");

let active = false;

container.addEventListener("mousedown", () => {
    active = true;
});

window.addEventListener("mouseup", () => {
    active = false;
});

container.addEventListener("mousemove", (e) => {

    if (!active) return;

    const rect = container.getBoundingClientRect();

    let x = e.clientX - rect.left;

    if (x < 0) x = 0;

    if (x > rect.width) x = rect.width;

    overlay.style.width = x + "px";

    line.style.left = x + "px";

});

const container = document.querySelector(".comparison-container");
const overlay = document.querySelector(".comparison-overlay");
const line = document.querySelector(".comparison-line");

let active = false;

function updateSlider(clientX) {
  const rect = container.getBoundingClientRect();
  let x = clientX - rect.left;

  x = Math.max(0, Math.min(x, rect.width));

  overlay.style.width = `${x}px`;
  line.style.left = `${x}px`;
}

// Mouse
container.addEventListener("mousedown", () => active = true);
window.addEventListener("mouseup", () => active = false);

window.addEventListener("mousemove", (e) => {
  if (!active) return;
  updateSlider(e.clientX);
});

// Touch
container.addEventListener("touchstart", () => active = true);

window.addEventListener("touchend", () => active = false);

window.addEventListener("touchmove", (e) => {
  if (!active) return;
  updateSlider(e.touches[0].clientX);
});
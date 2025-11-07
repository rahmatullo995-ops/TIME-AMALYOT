const red = document.getElementById("ReD")
const yellow = document.getElementById("YeLLow")
const green = document.getElementById("GreeN")

setTimeout(() => {
    red.style.backgroundColor = "red"
}, 0);
300
setTimeout(() => {
   yellow.style.backgroundColor = "yellow"
}, 4000);

setTimeout(() => {
    green.style.backgroundColor = "green"
 }, 5000);


 setTimeout(() => {
    red.style.backgroundColor = "red"
    yellow.style.backgroundColor = "red"
    green.style.backgroundColor = "red"
 }, 6000);

 setTimeout(() => {
    red.style.backgroundColor = "yellow"
    yellow.style.backgroundColor = "yellow"
    green.style.backgroundColor = "yellow"
 }, 7000);

 setTimeout(() => {
    red.style.backgroundColor = "green"
    yellow.style.backgroundColor = "green"
    green.style.backgroundColor = "green"
 }, 8000);
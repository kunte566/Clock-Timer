

let enddates;
const input = document.getElementById("enddate"); 
const startdate = new Date().getTime();

function last(){
    const now = new Date().getTime();

    const distancepending = enddates - now;
    const distancecovered = now - startdate;

    const days = Math.floor(distancepending / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distancepending % (1000 * 60 * 60 * 24)) / (1000 * 60 *60));
    const minutes = Math.floor((distancepending % (1000 * 60 * 60)) / (1000 * 60));
    const seconds  = Math.floor((distancepending % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    if(distancepending < 0){
        
        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";
    }
}
setInterval(last, 1000);

const model = document.getElementById("timer-modal");
const btn = document.getElementById("save-time");
const spn = document.querySelector(".close");
const btn1 = document.getElementById("opens")

btn1.onclick = ()=>
    model.style.display = "block";

spn.onclick =()=>{
    model.style.display = "none";
};
//     window.onclick = function(event){
//         if(event.target == model){
//             model.style.display = "none";
//         }
// };
btn.onclick = ()=>{
    const userdata = input.value;
    if(userdata){
        enddates = new Date(userdata).getTime();
    model.style.display = "none";
    }
    else{
        alert("Please enter a valid date and time");
    }

};
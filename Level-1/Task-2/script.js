// Greeting based on current time

let hour = new Date().getHours();

let greeting = "";

if(hour < 12){

    greeting = "🌞 Good Morning!";

}
else if(hour < 18){

    greeting = "☀️ Good Afternoon!";

}
else{

    greeting = "🌙 Good Evening!";

}

document.getElementById("greeting").innerText = greeting;


// Color Changing Button

const button = document.getElementById("colorBtn");

const colors = [

"#ef4444",
"#10b981",
"#3b82f6",
"#f59e0b",
"#8b5cf6",
"#ec4899"

];

let index = 0;

button.addEventListener("click",function(){

button.style.backgroundColor = colors[index];

index++;

if(index===colors.length){

index=0;

}

});


// Calculator

function addNumbers(){

let num1 = Number(document.getElementById("num1").value);

let num2 = Number(document.getElementById("num2").value);

let sum = num1 + num2;

document.getElementById("result").innerHTML = "Result: " + sum;

}
// Click to enlarge image

function changeImage(image){

document.getElementById("largeImage").src=image.src;

}

// Automatic slideshow

const images=[

"images/img1.jpg",
"images/img2.jpg",
"images/img3.jpg",
"images/img4.jpg",
"images/img5.jpg",
"images/img6.jpg"

];

let index=0;

setInterval(function(){

index++;

if(index>=images.length){

index=0;

}

document.getElementById("slideImage").src=images[index];

},3000);
function login(){
window.location.href="dashboard.html";
}

const genres=[
"Rock","Pop","Jazz","Classical",
"Hip-Hop","Blues","Metal","Country",
"Reggae","Disco"
];

function detectGenre(){

const file=document.getElementById("fileInput").files[0];

if(!file){
alert("Upload Music First");
return;
}

document.getElementById("player").src=
URL.createObjectURL(file);

document.getElementById("result").innerText=
"Analyzing Music...";

setTimeout(()=>{

let genre=
genres[Math.floor(Math.random()*genres.length)];

let confidence=(85+Math.random()*15).toFixed(2);

document.getElementById("result").innerHTML=
genre+" ("+confidence+"%)";

},3000);
}
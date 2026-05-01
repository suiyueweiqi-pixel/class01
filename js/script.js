const kuji = new Array(4);
kuji[0] = "<h1 style='color:green'>大吉</h1>";
kuji[1] = "<h2>中吉</h2>";
kuji[2] = "<h3>小吉</h3>";
kuji[3] = "<h4 style='color:red'>凶</h4>";

const uranauBtn = document.getElementById("uranau")
const kakusuBtn = document.getElementById("kakusu");
const myArea = document.querySelector("#myArea")

uranauBtn.onclick = () => {
    const num = Math.floor(kuji.length * Math.random());
    myArea.innerHTML = kuji[num];
    myArea.style.textAlign = "left";
    myArea.style.backgroundImage = "url(images/back.jpg)";
};

kakusuBtn.onclick = () => {
   if(myArea.style.visibility == "hidden"){
     myArea.style.visibility = "visible";
     kakusuBtn.textContent = "隠す";}
   else{
     myArea.style.visibility = "hidden";
     kakusuBtn.textContent = "表示する";
   }
}
let timer = 30;

function selectColor(color){
  alert("Selected Color: " + color);
}

function selectNumber(number){
  alert("Selected Number: " + number);
}

setInterval(() => {

  timer--;

  document.getElementById("timer").innerText = timer;

  if(timer == 0){

    let random = Math.floor(Math.random()*10);

    document.getElementById("result").innerText =
    "Result Number: " + random;

    timer = 30;
  }

},1000);
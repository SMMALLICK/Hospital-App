// ------------------------------------- surgery-card

let surgeryCard = document.querySelectorAll(".surgery-card");

surgeryCard.forEach(function (curCard) {
  // console.log(curCard);
  curCard.addEventListener("click", function () {
    let div = document.createElement("div");
    div.classList.add("surgeries");
    div.innerHTML = `
    <i id="surgRemove" class="fa-solid fa-xmark"></i>
    <img src=${curCard.firstElementChild.src} alt="">
    <h2>${curCard.lastElementChild.innerHTML}</h2>
    <span>Lorem ipsum dolor sit amet consectetur adipisicing elit. At, perspiciatis!</span>`;
    
    document.querySelector("body").appendChild(div);
    
    document.querySelector("#surgRemove").addEventListener("click", function () {
      div.remove();
    });
  });
});

// ------------------------------------- surgery-card

let doctorCard=document.querySelectorAll('.doctor-card');

doctorCard.forEach(function(doctorDets){
  // console.log(doctorDets);
  doctorDets.addEventListener("click", function(){
    let tagDiv = document.createElement("div");
    tagDiv.classList.add("doctDets");
    tagDiv.innerHTML=`
    <img src=${doctorDets.firstElementChild.src} alt="">
    <h2>${doctorDets.lastElementChild.innerHTML}</h2>`;
    document.querySelector("body").appendChild(tagDiv);
  });
  
})

// let surgeryCard = document.querySelectorAll('.surgery-card');

// surgeryCard.forEach(function(curcard){
//   console.log(curcard);
//   curcard.addEventListener('click', function(){
//     let div = document.createElement('div');
//     div.classList.add('surgeryDets');
//     div.innerHTML`
//     <i id="cross" class="fa-solid fa-xmark"></i>
//     <img src=${curcard.firstElementChild.src} alt="">
//     <h2>${curcard.lastElementChild.innerHTML}</h2>
//     <span>Lorem ipsum dolor sit amet consectetur adipisicing elit. At, perspiciatis!</span>`;

//     document.querySelector('body').appendChild(div);
//   })
  
// })

// ------------------------------------- background darkmode toggle

let moon = document.getElementById("moon");

moon.addEventListener("click", function () {
  document.querySelector("body").classList.toggle("darkMode");
  if (moon.className == "fa-solid fa-moon") {
    moon.className = "fa-solid fa-sun";
  } else {
    moon.className = "fa-solid fa-moon";
  }
});

// ------------------------------------- image slider

let CardSlide = document.querySelectorAll(".Review1");

let count = 0;

CardSlide.forEach(function (val, ind) {
  val.style.left = `${ind * 100}%`;
});

function myfun() {
  CardSlide.forEach(function (val, ind) {
    val.style.transform = `translateX(-${count * 100}%)`;
  });
}

setInterval(function () {
  count++;
  if (count == CardSlide.length) {
    count = 0;
  }
  myfun();
}, 2000);

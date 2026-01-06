const info = document.querySelectorAll(".info");
const nextBtn = document.querySelectorAll(".nextbtn");
const form = document.querySelector(".regForm");
let result = document.querySelector(".result");

let count = 0;

function displayinfo(index) {
  info.forEach((info) => info.classList.remove("active"));
  info[index].classList.add("active");
}

nextBtn.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    if (count < info.length - 1) {
      count++;
      displayinfo(count);
    }
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let output = {};
  for (let i = 0; i < form.elements.length; i++) {
    if (form.elements[i].classList.contains("nextbtn")) {
      continue;
    } else {
      output[form.elements[i].name] = form.elements[i].value;
    }
  }

  form.style.display = "none";
  result.style.display = "block";

  for (let x in output) {
    let p = document.createElement("p");
    p.textContent = x + " :: " + output[x];
    result.append(p);
  }
});

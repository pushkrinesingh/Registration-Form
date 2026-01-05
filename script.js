const info = document.querySelectorAll(".info");
const nextBtn = document.querySelectorAll(".nextbtn");
const form = document.querySelector(".regForm");

let count = 0;

function displayinfo(index) {
  info.forEach((info) => info.classList.remove("active"));
  info[index].classList.add("active");
  console.log(index);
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



const section = document.querySelector(".section");
const count = document.querySelector("#count");

let number = 0;

function render(k) {
  for (i = 1; i <= k; i++) {
    for (j = 1; j <= 5; j++) {
      seat = `${i} - ${j}`;
      const seats = document.createElement("button");
      seats.textContent = seat;
      seats.classList.add("seats");
      section.appendChild(seats);

      seats.addEventListener("click", function () {
        if (seats.classList.contains("selectedSeats")) {
          seats.classList.remove("selectedSeats");
          number--;
          count.textContent = number;
        } else {
          seats.classList.add("selectedSeats");
          number++;
          count.textContent = number;
        }
      });
    }
  }
}

render(3);

let show = document.querySelector(".btn");
let resultInput = document.querySelector(".result");

let array = [
  "AC",
  "←",
  "/",
  "+",
  "7",
  "8",
  "9",
  "-",
  "4",
  "5",
  "6",
  "*",
  "1",
  "2",
  "3",
  "=",
  "00",
  "0",
  ".",
];

// Normal loop (no reverse)
for (let i = 0; i < array.length; i++) {
  let btnClass = "";
  if (array[i] === "=") btnClass = "equal";
  if (array[i] === "AC") btnClass = "clear";

  show.innerHTML += `<button class="${btnClass}" onclick="num(${i})">${array[i]}</button>`;
}

function num(index) {
  let numvalue = array[index];

  if (numvalue === "AC") {
    clearAll();
  } else if (numvalue === "←") {
    removeLast();
  } else if (numvalue === "=") {
    evaluteresult();
  } else {
    resultInput.value += numvalue;
  }
}

function removeLast() {
  resultInput.value = resultInput.value.slice(0, -1);
}

function clearAll() {
  resultInput.value = "";
}

function evaluteresult() {
  try {
    resultInput.value = eval(resultInput.value) || "";
  } catch {
    resultInput.value = "Error";
  }
}

// Keyboard support fix
document.addEventListener("keydown", (e) => {
  if (
    (e.key >= "0" && e.key <= "9") ||
    ["+", "-", "*", "/", ".", "%"].includes(e.key)
  ) {
    resultInput.value += e.key;
  } else if (e.key === "Enter") {
    evaluteresult();
  } else if (e.key === "Backspace") {
    removeLast();
  } else if (e.key.toLowerCase() === "c") {
    clearAll();
  }
});
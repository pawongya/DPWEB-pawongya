const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left-operand");
const operatorSelect = document.getElementById("operator");
const rightInput = document.getElementById("right-operand");

function isNonNegativeInteger(value) {
  return /^\d+$/.test(value.trim());
}

function calculate(a, b, op) {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return a / b;
    case "%":
      return a % b;
    default:
      return NaN;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const leftRaw = leftInput.value;
  const rightRaw = rightInput.value;
  const op = operatorSelect.value;

  if (!isNonNegativeInteger(leftRaw) || !isNonNegativeInteger(rightRaw)) {
    alert("Error : (");
    return;
  }

  const left = Number(leftRaw.trim());
  const right = Number(rightRaw.trim());

  if ((op === "/" || op === "%") && right === 0) {
    alert("It's over 9000!");
    return;
  }

  const result = calculate(left, right, op);
  console.log(result);
  alert(result);
});

setInterval(() => {
  alert("Please, use me.");
}, 30000);

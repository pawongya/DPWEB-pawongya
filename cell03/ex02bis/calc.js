$(function () {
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

  $("#calc-form").on("submit", function (event) {
    event.preventDefault();

    const leftRaw = $("#left-operand").val();
    const rightRaw = $("#right-operand").val();
    const op = $("#operator").val();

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

  setInterval(function () {
    alert("Please, use me.");
  }, 30000);
});

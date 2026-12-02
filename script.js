const gateSelect = document.querySelector("#gate");
const inputA = document.querySelector("#a");
const inputB = document.querySelector("#b");
const inputBContainer = document.querySelector("#inputB");
const output = document.querySelector("#output");

function updateOutput() {
  const gate = gateSelect.value;
  const a = Number(inputA.value);
  const b = Number(inputB.value);

  let result;

  if (gate === "AND") result = a & b;
  if (gate === "OR") result = a | b;
  if (gate === "XOR") result = a ^ b;
  if (gate === "NOT") result = 1 - a;

  output.textContent = result;
  inputBContainer.hidden = gate === "NOT";
}

gateSelect.addEventListener("change", updateOutput);
inputA.addEventListener("change", updateOutput);
inputB.addEventListener("change", updateOutput);

updateOutput();
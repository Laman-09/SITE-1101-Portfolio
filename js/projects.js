
// Interactive Boolean Logic Simulator

const gateButtons = document.querySelectorAll(".gate-button");
const inputA = document.getElementById("input-a");
const inputB = document.getElementById("input-b");
const gateSymbol = document.getElementById("gate-symbol");
const outputLight = document.getElementById("output-light");
const outputValue = document.getElementById("output-value");
const explanation = document.getElementById("gate-explanation");

let currentGate = "AND";
let a = 0;
let b = 0;

function updateCircuit() {
    let result;

    if (currentGate === "AND") {
        result = a && b;
        explanation.textContent =
            "AND outputs 1 only when both inputs are 1.";
    } else if (currentGate === "OR") {
        result = a || b;
        explanation.textContent =
            "OR outputs 1 when at least one input is 1.";
    } else {
        result = Number(!a);
        explanation.textContent =
            "NOT reverses its input: 0 becomes 1 and 1 becomes 0.";
    }

    inputA.textContent = `A: ${a}`;
    inputB.textContent = `B: ${b}`;

    inputA.classList.toggle("on", Boolean(a));
    inputB.classList.toggle("on", Boolean(b));

    inputA.setAttribute("aria-pressed", Boolean(a));
    inputB.setAttribute("aria-pressed", Boolean(b));

    inputB.hidden = currentGate === "NOT";

    gateSymbol.textContent = currentGate;

    outputValue.textContent = `OUTPUT: ${result}`;
    outputLight.classList.toggle("on", Boolean(result));
}

inputA.addEventListener("click", () => {
    a = 1 - a;
    updateCircuit();
});

inputB.addEventListener("click", () => {
    b = 1 - b;
    updateCircuit();
});

gateButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentGate = button.dataset.gate;

        gateButtons.forEach(item => {
            const selected = item === button;
            item.classList.toggle("selected", selected);
            item.setAttribute("aria-pressed", selected);
        });

        updateCircuit();
    });
});

gateButtons.forEach(button => {
    button.setAttribute(
        "aria-pressed",
        button.dataset.gate === currentGate
    );
});

updateCircuit();

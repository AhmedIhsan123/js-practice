import { result1 } from "./q1.js";
import { result2 } from "./q2.js";
import { result3 } from "./q3.js";
import { result4 } from "./q4.js";

const pElements = [];

for (let i = 1; i <= 4; i++) {
	pElements.push(document.getElementById(`q${i}`));
}

pElements[0].textContent = `Q1: ${result1}`;
pElements[1].textContent = `Q2: ${result2}`;
pElements[2].textContent = `Q3: ${result3}`;
pElements[3].textContent = `Q4: ${result4}`;

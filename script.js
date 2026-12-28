let Cgpa = 0;
let length = 0;

let sems = document.getElementById("sems");

sems.addEventListener("change", function () {
    length = Number(sems.value);
    createboxes(length);
});

function createboxes(len) {
    let one = document.getElementById("createsem");
    one.innerHTML = "";

    let i = 1;

    while (i <= len) {
        let data = `<input placeholder="Enter CGPA for Sem ${i}" type="number" step="0.01" id="${i}">`;
        one.insertAdjacentHTML("beforeend", data);
        i++;
    }
}

const btn = document.getElementById("calculate");

btn.addEventListener("click", function () {
    let cgpalist = [];

    let i = 0;

    while (i < length) {
        const element = document.getElementById(`${i + 1}`);
        cgpalist[i] = element.value;
        i++;
    }

    let j = 0;
    let sum = 0;

    while (j < cgpalist.length) {
        sum += Number(cgpalist[j]);
        j++;
    }

    Cgpa = sum / cgpalist.length;

    const show = document.getElementById("show");
    show.innerHTML = Cgpa.toFixed(2);
});

const predict = document.getElementById("enter");
const target = document.getElementById("target");

predict.addEventListener("click", function () {
    if (Cgpa === 0) {
        alert("Calculate CGPA first");
        return;
    }

    let selectedsems = Number(sems.value);
    let obtainedCgpa = Cgpa;
    let Target = Number(target.value);

    let remainingsems = 8 - selectedsems;

    const element = document.getElementById("TargetCgpa");

    if (remainingsems !== 0) {
        let a = obtainedCgpa * selectedsems;
        let b = 8 * Target;
        let final = (b - a) / remainingsems;

        element.innerHTML =
            `You need ${final.toFixed(2)} CGPA in the remaining semesters to reach your target.`;
    } else {
        element.innerHTML = "No semesters remaining.";
    }
});

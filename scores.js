"use strict";

const getElement = selector => document.querySelector(selector);

const displayScores = scores => {
    // filter scores
    const filter = parseInt(getElement("#filter").value);
    let filteredScores = scores.filter(score => score[2] >= filter);

    // sort filtered scores
    const sort = getElement("#sort").value;

    filteredScores.sort((a, b) => {
        if (sort === "fname") {
            return a[0].localeCompare(b[0]);
        } else if (sort === "lname") {
            return a[1].localeCompare(b[1]);
        } else {
            return a[2] - b[2];
        }
    });

    // get total of filtered scores and build display string
    let total = 0;
    let displayString = "";

    for (const score of filteredScores) {
        displayString += `${score[0]} ${score[1]}: ${score[2]}\n`;
        total += score[2];
    }

    // calculate the average
    let average = 0;

    if (filteredScores.length > 0) {
        average = total / filteredScores.length;
    }

    // display
    getElement("#score_list").value = displayString;
    getElement("#avg").textContent = average.toFixed(2);
};

document.addEventListener("DOMContentLoaded", () => {

    const scores = [];

    getElement("#add_score").addEventListener("click", () => {
        const firstName = getElement("#first_name").value.trim();
        const lastName = getElement("#last_name").value.trim();
        const score = parseInt(getElement("#score").value);

        if (firstName === "" || lastName === "" || isNaN(score)) {
            alert("Please enter a first name, last name, and score.");
            return;
        }

        scores.push([firstName, lastName, score]);

        displayScores(scores);

        getElement("#first_name").value = "";
        getElement("#last_name").value = "";
        getElement("#score").value = "";

        getElement("#first_name").focus();
    });

    getElement("#clear_scores").addEventListener("click", () => {
        scores.length = 0;
        displayScores(scores);
        getElement("#first_name").focus();
    });

    getElement("#sort").addEventListener("change", () => {
        displayScores(scores);
    });

    getElement("#filter").addEventListener("change", () => {
        displayScores(scores);
    });

    // set focus on first text box on load
    getElement("#first_name").focus();
});

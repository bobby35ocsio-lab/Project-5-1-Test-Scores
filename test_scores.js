"use strict";

const scores = prompt("Enter test scores separated by commas:");

if (scores === null || scores.trim() === "") {
    document.querySelector("#results").innerHTML =
        "<p>No scores were entered.</p>";
} else {
    const scoreArray = scores.split(",").map(Number);

    const lowScore = Math.min(...scoreArray);
    const highScore = Math.max(...scoreArray);

    const total = scoreArray.reduce((sum, score) => sum + score, 0);
    const averageScore = total / scoreArray.length;

    displayResults(scoreArray, lowScore, highScore, averageScore);
}

function displayResults(scores, low, high, average) {
    document.querySelector("#results").innerHTML = `
        <p><strong>Scores:</strong> ${scores.join(", ")}</p>
        <p><strong>Low score:</strong> ${low}</p>
        <p><strong>High score:</strong> ${high}</p>
        <p><strong>Average score:</strong> ${average.toFixed(1)}</p>
    `;
}
let randomNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
    const guess = Number(document.getElementById("guessInput").value);
    const message = document.getElementById("message");

    if (!guess) {
        message.textContent = "Enter a number!";
        return;
    }

    if (guess === randomNumber) {
        message.textContent = "🎉 Correct! You guessed it!";
    } else if (guess > randomNumber) {
        message.textContent = "📉 Too high! Try again.";
    } else {
        message.textContent = "📈 Too low! Try again.";
    }
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    document.getElementById("message").textContent = "";
    document.getElementById("guessInput").value = "";
}

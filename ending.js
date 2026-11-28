// ENDING SCREEN
// Called by game.js when the last question has been answered.

function showEndingSummary(score, total) {
    const main = document.querySelector('main');
    const percent = total === 0 ? 0 : Math.round((score / total) * 100);

    main.innerHTML = `
        <section id="ending-screen" class="text-container">
            <h2>Your results</h2>
            <p>You got ${score} out of ${total} correct (${percent}%).</p>
            <p>${getComment(percent)}</p>
        </section>
    `;
}

// TODO (ending owner): adjust cutoffs and wording
function getComment(percent) {
    if (percent >= 67) return 'Great job! You know your sustainability facts.';
    if (percent >= 34) return 'Nice effort! Keep learning about sustainable actions.';
    return 'Keep learning, there are lots of easy sustainable actions to try!';
}

# Sustainability True or False

A true-or-false quiz game, the second game for the Capstone project with the UST Office of Sustainability.

## File structure

| File | Role |
| `questions.json` | All statements, answers, and explanations (the data) |
| `index.html` | Page layout: statement, True/False buttons, feedback popup |
| `main.css` | Styling |
| `game.js` | Game logic: load questions, check answers, keep score |
| `ending.js` | Results screen shown after the last question |
| `images/`, `fonts/` | Backgrounds and fonts |

## How it works

`questions.json` -> `game.js` (fetches it, shows each statement, scores answers) -> `index.html` + `main.css` (what the player sees) -> `ending.js` (results screen).

## Adding questions

Add an object to the `Questions` array in `questions.json`:

```json
{
    "Statement": "Recycling a cereal box is better than throwing it in the trash",
    "Answer": true,
    "Explanation": "Short explanation shown after the player answers."
}
```

`Answer` must be `true` or `false` without quotes.

# Sustainability True or False

A true-or-false quiz game, the second game for the "Day in the Life" project with the UST Office of Sustainability.

## File structure

| File | Role | Owner |
|---|---|---|
| `questions.json` | All statements, answers, and explanations (the data) | TODO |
| `index.html` | Page layout: statement, True/False buttons, feedback popup | TODO |
| `main.css` | Styling (same palette as game 1) | TODO |
| `game.js` | Game logic: load questions, check answers, keep score | TODO |
| `ending.js` | Results screen shown after the last question | TODO |
| `images/`, `fonts/` | Backgrounds and fonts | TODO |

## How it works

`questions.json` -> `game.js` (fetches it, shows each statement, scores answers) -> `index.html` + `main.css` (what the player sees) -> `ending.js` (results screen).

## Adding questions

Add an object to the `Questions` array in `questions.json`:

```json
{
    "Statement": "Recycling a glass bottle saves energy compared to making a new one.",
    "Answer": true,
    "Explanation": "Short explanation shown after the player answers."
}
```

`Answer` must be `true` or `false` without quotes.

## Running locally

Open the folder in VS Code, right-click `index.html`, and choose **Open with Live Server**. (Opening the file by double-clicking will not work because the game loads `questions.json` with `fetch`.)

## Git workflow

1. Create a branch for your task (`git checkout -b your-task`).
2. Commit your changes and push the branch.
3. Open a pull request on GitHub and ask a teammate to review it before merging into `main`.

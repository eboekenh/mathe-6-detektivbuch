<div align="center">

# 🕵️ Mathe 6 Detektivbuch · Demo

**An interactive maths book for grade 6 (German curriculum), told as a detective story.**
Every chapter is a case, every task is a clue. Learners solve tasks, get instant and kind feedback, and earn detective ranks.

![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![No runtime dependencies](https://img.shields.io/badge/runtime%20dependencies-none-26715f)
[![Tests](https://github.com/eboekenh/mathe-6-detektivbuch/actions/workflows/tests.yml/badge.svg)](https://github.com/eboekenh/mathe-6-detektivbuch/actions/workflows/tests.yml)
![UI language](https://img.shields.io/badge/UI-Deutsch-0f527c)
![License: PolyForm Noncommercial](https://img.shields.io/badge/license-PolyForm%20Noncommercial-a96e27)

**▶ Live demo:** [eboekenh.github.io/mathe-6-detektivbuch](https://eboekenh.github.io/mathe-6-detektivbuch/)

![Start page](docs/screenshots/overview.png)

</div>

> This public demo contains **chapter 1 (Teilbarkeit, divisibility)**. The full book has 11 chapters and a revision part and is used in my own lessons.

## Why I built it

I tutor maths for children in Berlin and wrote a workbook for grade 6. On paper, learners work alone between two lessons: they do not know whether an answer is right, they cannot ask for a small hint, and I only see a week later where they got stuck.

The interactive version keeps the content of the book and adds what paper cannot do: feedback, hints in small steps, visible progress and a story that makes it easier to start.

## Features

| Area | What it does |
| --- | --- |
| **Case files** | Explanations, examples, tasks, homework, puzzles and a chapter test, in the same order as the printed book. Several learners can use one device. |
| **Answer check** | 80 of the 102 tasks in this chapter are checked automatically. The check accepts common ways of writing an answer (`2^4 · 3`, `2³ · 3²`, `ggT(18, 30) = 6`) and says which parts are right. |
| **Hints first** | A wrong answer shows a hint, never the result. Solutions are locked with a teacher password. |
| **Drawing pad** | Squared paper for sketches, factor trees and written work. |
| **Motivation** | XP, ranks from "Spurensucher:in" to "Meisterdetektiv:in", badges and a learning streak. No leaderboard. |
| **Self-assessment** | Learners rate from 0 to 10 how sure they feel after each lesson. The statistics page shows what to practise next. |
| **Teacher mode** | Confirm or return tasks, release solutions, reset a section, save and restore progress. |

| Feedback and hint | Chapter overview |
| --- | --- |
| ![Feedback](docs/screenshots/feedback.png) | ![Chapter](docs/screenshots/chapter.png) |

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="Mobile view" width="280">
  <br><sub>Works on phones and tablets</sub>
</p>

## Product work

Problem, users, user stories, acceptance criteria, decisions and backlog are documented in [docs/PRODUCT.md](docs/PRODUCT.md).

## Your data

- Progress is stored only in this browser (`localStorage`). Nothing is sent to a server, to this repository or to me.
- Other browsers or devices start fresh. Clearing site data deletes the progress. Teacher mode can save a backup file.
- The teacher password is set by whoever uses the page. It keeps learners from peeking; it is not a security feature.
- The page makes no external requests. The web fonts are part of this repository (SIL Open Font License, see `fonts/`).

## Tech

- `index.html` (HTML, CSS and vanilla JavaScript), `book.json` (content) and `answers.json` (answer rules and hints). No framework, no build step.
- End-to-end and accessibility tests with [Playwright](https://playwright.dev) and [axe-core](https://github.com/dequelabs/axe-core), run on every push with GitHub Actions. One test enters every model answer and expects it to be accepted.

```bash
npm ci
npx playwright install chromium
npm test
npm run serve   # http://127.0.0.1:4173
```

## Author

**Ecem Bökenheide**, engineer and AI specialist with a focus on product ownership, and maths tutor.
[LinkedIn](https://www.linkedin.com/in/ecemboekenheide/) · [GitHub](https://github.com/eboekenh)

Feedback is welcome on LinkedIn. See also [Die Brüche-Show](https://github.com/eboekenh/fractions-self-check), a self-check page for fractions.

## License

Free for personal and classroom use. Commercial use requires permission.
[PolyForm Noncommercial License 1.0.0](LICENSE)

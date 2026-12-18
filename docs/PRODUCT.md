# Product scope and acceptance criteria

Mathe 6 Detektivbuch turns a printed grade 6 workbook into an interactive book. This document describes the public demo with chapter 1, not a hosted learning platform.

## Problem

Between two lessons learners work alone. They do not know whether an answer is right, they either get no help or the full solution, and the tutor sees only in the next lesson where they got stuck.

## Users

| User | Context | What matters to them |
| --- | --- | --- |
| **Learner** (primary), 11 to 13 years | Alone at home, on a phone, tablet or laptop. German may be a second language. | Quick feedback, short sentences, small hints, a reason to continue. |
| **Tutor / teacher** | Prepares lessons, assigns homework. | Same content as the book, control over solutions, a view of progress and confidence. |
| **Parent** | Wants to help, may not know the current method. | No account, no ads, no data collection. |

## User stories and acceptance criteria

| ID | Story | Accepted when | Test |
| --- | --- | --- | --- |
| US-01 | As a learner, I want to know right away if my answer is right. | Checkable tasks give a result after one click; every model answer is accepted. | every model answer is accepted |
| US-02 | As a learner, I want to write answers the way I do on paper. | Powers, dots, `ggT(…) =` and gaps in the text are understood. | common ways of writing, gaps |
| US-03 | As a learner, I want to see which part is wrong. | Feedback names right, wrong and missing parts. | partly correct answers |
| US-04 | As a learner, I want a hint instead of the solution. | A wrong answer shows one more hint and never the result. | a wrong answer shows a hint |
| US-05 | As a learner, I want to continue where I stopped. | Points and answers are still there after a reload. | progress survives a reload |
| US-06 | As a teacher, I want to decide when a solution is shown. | Solutions need a password; the chapter test offers no hints. | solutions need the teacher password |
| US-07 | As a parent, I want no account and no data collection. | No requests to other servers, also not for fonts. | nothing is sent to or loaded from another server |
| US-08 | As a learner, I want to use my phone. | No sideways scrolling at 360 px; no serious accessibility violations. | 360 px, accessibility |

## Decisions

- **Same order as the paper book**, so that learners can switch between book and screen.
- **One result field per task.** Separate boxes for every sub-task made the cards long and confusing.
- **Resetting a task keeps notes and drawings.** Work a child has done should not disappear with one click.
- **Confidence is asked after each lesson.** "Right" and "I feel sure" are different things, and both help to plan the next lesson.
- **Rules instead of AI for the answer check in this demo.** It works without an account, gives the same result every time and sends no data.
- **Only chapter 1 is public.** It shows the product without publishing the complete teaching material.

## Out of scope for the demo

Accounts, sync between devices, uploads, videos and automatic checks of drawings or written explanations.

## Backlog

| Priority | Item |
| --- | --- |
| High | Watch learners use the demo and note where they get stuck |
| High | Recognise typical mistakes and answer them specifically, as in Die Brüche-Show |
| Medium | Task-specific hints in addition to the lesson hints |
| Medium | Page in simple German and a glossary for learners with German as a second language |
| Low | Print view for a finished case file |

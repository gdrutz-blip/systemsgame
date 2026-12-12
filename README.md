# Gear Up

A review game for Grade 8 Science, Unit 3: Systems in Action (2022 Ontario curriculum, Strand D).
Students guide a little robot through the workshop, from what a system is to force, work, simple machines,
mechanical advantage, friction and automation. Every lesson up to the review day has a stop. A wrong answer knocks the robot off track, with a hint.

Live site (once GitHub Pages is on, from **main / root**): **https://gdrutz-blip.github.io/systemsgame/**
Teacher page: **https://gdrutz-blip.github.io/systemsgame/teacher/**

## Works at any point in the unit

- **We’ve learned up to** on the home screen opens only the stops taught so far.
- A lesson link sets it for the student’s device, for example `?upto=9` after Lesson 9.
  The teacher page lists the link for every lesson.
- Each stop can be played on its own (5 questions), or students take **the full trip** through every open stop.
  After Lesson 19 the full trip is a whole-unit review.
- **Classroom board** gives big text. **Two teams take turns** plays Team A against Team B.

| Lesson | Stop |
|---|---|
| 1 | System or Not? |
| 2 | In and Out (purpose, inputs and outputs) |
| 3 | Parts and Steps (components and processes) |
| 4 | The Assembly Line (productivity) |
| 5 | Quiz Checkpoint (two questions from each of Stops 1 to 4) |
| 6 | Mass or Weight? |
| 7 | Is It Really Work? |
| 8 | The Work Lab |
| 9 | Work Problems |
| 10 | Six Simple Machines |
| 11 | Mechanical Advantage |
| 12 | Lever Lab |
| 13 | Ramp and Pulley Lab |
| 14 | Second Checkpoint (one question from each of Lessons 6 to 13) |
| 15 | Friction Fix-It |
| 16 | Then and Now |
| 17 | Who’s Driving? (automation) |
| 18 | Another Way |
| 19 | Final Inspection (read the data, review stations and the whole unit) |

Lesson 20 is the unit test and Lessons 21 to 26 are the System Analysis Project, so they have no stop.
Questions from Check-In Quiz 1, Check-In Quiz 2 and the unit test are not copied into the game, and the calculations use different numbers.

## Turn on GitHub Pages (one time)

1. In this repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Pick **main** and **/ (root)**, then **Save**.
4. After a minute or two the site is at https://gdrutz-blip.github.io/systemsgame/

## Changing questions

All questions are in `assets/js/questions.js`, grouped by stop. Each one names the lesson file it came from (`src`).
The stops, their lessons and the off-track messages are in `assets/js/stops.js`.

Check the questions after an edit:

```
node tests/check-questions.js
```

To try the site on your own computer, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Privacy

Plain HTML, CSS and JavaScript. No accounts, no tracking, nothing sent anywhere: stars and settings stay in the browser on that device.

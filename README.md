# Attendance Calculator

A lightweight browser tool that turns attendance records into a clear plan: see your current percentage, how many consecutive classes you need to attend, or how many you can miss while staying above a chosen target.

[Live demo](https://uday-deshmukh1.github.io/attendance-calculator/) · [Technical documentation](Attendance%20Calculator%20-%20Technical%20Documentation.pdf)

## The problem

Students often know the required attendance percentage but still have to work out what it means for their next few classes. The denominator changes with every class, so simply subtracting percentages gives the wrong answer. This project makes that calculation explicit and shows the resulting attendance.

## Features

- Calculate attendance from attended and total classes.
- Calculate additional classes needed to reach a target.
- Calculate the remaining absence allowance when already above the target.
- Show current and projected attendance side by side.
- Validate attendance counts and handle the special 100% target case.

## Tech stack

| Technology | Responsibility |
| --- | --- |
| HTML | Inputs and result layout |
| CSS | Page styling |
| JavaScript | Validation, calculation and DOM updates |

No framework, backend, database or package installation is required.

## How the calculation works

Let `P` be attended classes, `T` total classes and `r` the target as a fraction.

- Current percentage: `100 × P / T`.
- Classes to attend when below target: `ceil((r × T − P) / (1 − r))`.
- Classes that can be missed when above target: `floor(P / r − T)`.

For example, 30 attended out of 50 is 60%. Reaching 75% requires attending the next 30 classes: 60/80 = 75%. Rounding up avoids promising a target before it is reached.

These formulas assume equally weighted classes and a target between 0% and 100%. A 100% target is handled separately: previous absences cannot be undone by attending a finite number of additional classes.

## Run locally

```sh
git clone https://github.com/Uday-deshmukh1/attendance-calculator.git
cd attendance-calculator
```

Open `index.html` in a browser.

## Repository guide

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Application interface |
| [script.js](script.js) | Calculation and validation logic |
| [style.css](style.css) | Visual presentation |
| [Technical documentation](Attendance%20Calculator%20-%20Technical%20Documentation.pdf) | Formulas and decision flow |

## Engineering focus

The core challenge is translating an attendance rule into integer decisions without rounding errors at the threshold. The project demonstrates arithmetic reasoning, input validation and clear feedback through a small, inspectable implementation.

## Regression tests

With Node.js 24 installed, run:

    node --test tests/calculator.test.cjs

No package installation is needed. Tests reject fractional, blank and unsafe counts; verify the 100% case; and check minimal integer decisions for 15,450 attendance scenarios. Count inputs are limited to one billion and targets to whole percentages from 1 to 100, keeping intermediate arithmetic exact.

The calculation uses integer percentage products before division to avoid floating-point boundary errors such as recommending two classes instead of one for 3/4 attendance with an 80% target.

## Next improvements

- Add subject-specific target presets.
- Support subject-wise records and saved scenarios.
- Improve keyboard and screen-reader feedback.

## License

See [LICENSE](LICENSE).

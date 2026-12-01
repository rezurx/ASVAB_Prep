# ASVAB Prep

A free, self-contained course for the ASVAB (Armed Services Vocational Aptitude Battery). It runs entirely in the browser. There is nothing to install and no account to create.

Made by John W. Brown as an independent personal project.

## What is in it

- **Starting-Point Check:** a 52-question diagnostic that shows which areas need the most work.
- **Nine subtest modules:** lessons, practice questions with explanations, and timed drills at computer length and paper length.
  - Arithmetic Reasoning
  - Mathematics Knowledge
  - Word Knowledge
  - Paragraph Comprehension
  - General Science
  - Electronics Information
  - Auto and Shop Information
  - Mechanical Comprehension
  - Assembling Objects
- **Full-length practice tests:** all nine subtests in test order, each with its own clock, at computer length (135 questions) and paper length (225 questions).
- **My Progress:** lessons done, drill and practice test scores, and backup and restore.
- **Reference pages:** how the test versions differ and how scoring works, with links to official sources.

Many questions are generated fresh each time, so drills and practice tests do not repeat.

## Using it

Open `index.html` through a web server. With GitHub Pages turned on for this repository, the course is served from the repository's Pages address.

To run it on your own computer:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000` in a browser. Opening `index.html` directly from the file system will not work, because the browser blocks the page from loading its content files that way.

## How it is built

Plain static files with no build step.

- `index.html`: the whole app.
- `gen.js`: question generators and diagram drawing.
- `content/`: lessons and question banks, one JSON file per subtest, plus the diagnostic.

Progress and practice scores are saved automatically in the browser. Nothing is sent anywhere. The My Progress page shows lessons done, drill scores, and practice test history, and lets a person save a backup file to protect their progress or move it to another device.

## Important limits

- These are original practice questions written to match ASVAB topics and style. They are not actual test questions.
- Scores shown are counts of correct answers. The course does not predict an official score or an AFQT percentile.
- The computer-length tests do not adapt their difficulty the way the real computer test does.
- Not affiliated with the Department of War or any branch of the military.
- Score requirements and testing rules change. Confirm anything important with a recruiter.

Question counts, time limits, and testing rules come from the official ASVAB program site, [officialasvab.com](https://www.officialasvab.com/), as of December 2026.

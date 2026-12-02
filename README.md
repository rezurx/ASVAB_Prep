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
- **Study Plan:** a week-by-week lesson schedule built from the Starting-Point Check results and the number of weeks until the test.
- **Flashcards:** every fact-based subtest has a flashcard deck that brings back the cards not yet known.
- **Quick Reference:** a printable page of the formulas and facts worth memorizing, plus test-day rules.
- **Sign in:** people who share a device each add their name, with an optional PIN, and keep separate progress.
- **My Progress:** lessons done, drill and practice test scores, and backup and restore.
- **Reference pages:** how the test versions differ and how scoring works, with links to official sources.

Auto and Shop includes picture questions and picture glossaries of tools, fasteners, and engine parts.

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
- `img/`: line drawings of tools and parts used in Auto and Shop.
- `content/`: lessons and question banks, one JSON file per subtest, plus the diagnostic.

Progress and practice scores are saved automatically in the browser. Nothing is sent anywhere. The My Progress page shows lessons done, drill scores, and practice test history, and lets a person save a backup file to protect their progress or move it to another device.

## Sign-in and accounts

Sign-in is device-only. Names, optional PINs, and progress are kept in the browser's local storage. Nothing is sent to a server, and nothing syncs between devices. The PIN is a convenience for shared devices, not strong security.

The code is arranged so real accounts can be added later without reworking the course:

- All saved state for one person is a single JSON object, the same one the backup file contains.
- Every save goes through one `save()` function in `index.html`.
- A `Sync` hook sits next to it and is `null` by default. Setting `Sync = { push(profile, state) { ... } }` sends the state to a server after each save.

Adding real accounts would also need a sign-in service, a place to store one JSON record per user, loading that record at sign-in, and a privacy notice, because the site would then hold personal data.

## Important limits

- These are original practice questions written to match ASVAB topics and style. They are not actual test questions.
- Scores shown are counts of correct answers. The course does not predict an official score or an AFQT percentile.
- The computer-length tests do not adapt their difficulty the way the real computer test does.
- Not affiliated with the Department of War or any branch of the military.
- Score requirements and testing rules change. Confirm anything important with a recruiter.

Question counts, time limits, and testing rules come from the official ASVAB program site, [officialasvab.com](https://www.officialasvab.com/), as of December 2026.

## License

Free to use, share, and adapt for non-commercial purposes under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Credit John W. Brown and link back here, do not sell it or use it commercially, and release anything you build from it under the same license. See [LICENSE.md](LICENSE.md).

If you improve it, please open an issue or a pull request and say what you changed. That is a request, not a condition, but it is how the improvement gets back to everyone.

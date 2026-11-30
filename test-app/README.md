# Quiz CLI

> An interactive command-line quiz game for testing and learning programming knowledge, built with zero dependencies on Node.js.

![License](https://img.shields.io/badge/license-MIT-blue.svg) ![Version](https://img.shields.io/badge/version-1.0.0-green.svg) ![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)

## 📋 Table of Contents
- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [Customizing Questions](#-customizing-questions)
- [File Structure](#-file-structure)
- [Scripts](#-scripts)
- [Testing](#-testing)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🔭 Overview

**Quiz CLI** is an interactive, terminal-based multiple-choice quiz game written in modern JavaScript (ES Modules) for Node.js. It loads questions from a local JSON file, lets the player choose a category and the number of questions, and then walks through each question with a progress bar, instant feedback, and an explanation for every answer.

The project uses only Node.js built-in modules (`node:readline`, `node:fs/promises`, `node:path`, `node:url`) and ANSI escape codes for colored output, so there are **no external dependencies** to install. The source code is heavily commented and is also a compact demonstration of ES modules, async/await, classes, array methods, destructuring, and template literals.

It is intended for learners who want to test their JavaScript, Node.js, and general programming knowledge, and for developers who want a simple reference for building interactive CLI applications.

---

## ✨ Features

- Interactive menu-driven CLI using the built-in `readline` module
- Three built-in question categories: **JavaScript Basics**, **Node.js Fundamentals**, and **General Programming** (5 questions each)
- Choice of quiz length: all questions, 3 questions, or 5 questions (options shown depend on the number of questions available)
- Questions are shuffled each round using the Fisher-Yates algorithm
- Visual progress bar and question counter
- Immediate correct/incorrect feedback, with the correct answer and an explanation shown
- Final results screen with score, percentage, and a performance message
- Review of incorrectly answered questions at the end
- "Play again" loop to try other categories
- Colored terminal output with a dependency-free ANSI color helper
- Input validation for menu choices
- Easily extendable question bank via `data/questions.json`

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Language | JavaScript (ES Modules) |
| Runtime | Node.js >= 18.0.0 |
| Data Storage | Local JSON file (`data/questions.json`) |
| Terminal I/O | Node.js `readline`, ANSI escape codes |
| Dependencies | None |
| Testing | Node.js built-in test runner (`node --test`) |

---

## ✅ Prerequisites

- [Node.js](https://nodejs.org/) >= 18.0.0
- npm (bundled with Node.js) — only needed to run the package scripts
- A terminal that supports ANSI colors and Unicode characters

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/soumi-basu-91/test-app.git
cd test-app/test-app
```

> The application lives in the `test-app/` subdirectory of the repository.

### 2. Install Dependencies
The project has no dependencies, so no `npm install` is required.

### 3. Start the Application
```bash
npm start
```
or
```bash
node index.js
```

---

## 🔧 Configuration

No environment variables or configuration files are required. The only configurable element is the question bank at `data/questions.json` (see [Customizing Questions](#-customizing-questions)).

---

## 🚀 Usage

### Basic Usage

```bash
npm start
```

1. Choose a category by entering its number.
2. Choose how many questions you want (all, 3, or 5).
3. Press Enter to begin, then answer each question by entering the option number.
4. Review your results and choose whether to play again (`y`/`n`).

### Example Session

```text
Choose a category:

  1. JavaScript Basics
  2. Node.js Fundamentals
  3. General Programming

Your choice (enter number): 1

How many questions?

  1. All questions
  2. 3 questions
  3. 5 questions

Your choice (enter number): 2

[██████████░░░░░░░░░░░░░░░░░░░░] 33%
Question 2 of 3

What does '===' check for?

  1. Value only
  2. Type only
  3. Value and type
  4. Reference

Your choice (enter number): 3

✓ Correct!
💡 The strict equality operator (===) checks both value and type without coercion.
```

### Scoring Messages

| Score | Message |
|-------|---------|
| 100% | Perfect score! Amazing! 🏆 |
| 80%+ | Great job! Well done! 🌟 |
| 60%+ | Good effort! Keep learning! 👍 |
| 40%+ | Not bad! Room for improvement. 📚 |
| Below 40% | Keep practicing! You'll get better! 💪 |

The `index.js` file also has a `#!/usr/bin/env node` shebang, so it can be executed directly on Unix-like systems after `chmod +x index.js`.

---

## 📝 Customizing Questions

Questions are stored in `data/questions.json` using this schema:

```json
{
  "categories": {
    "category-id": {
      "name": "Display Name",
      "questions": [
        {
          "question": "Question text?",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "answer": 2,
          "explanation": "Why the answer is correct."
        }
      ]
    }
  }
}
```

- `answer` is the **zero-based index** of the correct option in `options`.
- `explanation` is optional; if present, it is shown after each answer.
- Add a new category by adding a new key under `categories`; it appears in the menu automatically.
- Selecting "3 questions" or "5 questions" uses the first N questions of the category, which are then shuffled.

---

## 📁 File Structure

```
test-app/
├── data/
│   └── questions.json   # Question bank organized by category
├── src/
│   ├── colors.js        # ANSI color/style helpers (red, green, success, error, etc.)
│   ├── input.js         # readline helpers: createInterface, prompt, select, confirm, pressEnter
│   └── quiz.js          # Quiz class (scoring, progress bar, results) and shuffle function
├── index.js             # Entry point: banner, category selection, main game loop
├── package.json         # Project metadata and scripts
└── README.md
```

### Module Overview

| Module | Responsibility |
|--------|----------------|
| `index.js` | Loads questions, shows the banner, handles category/length selection, runs the quiz loop and replay prompt, handles errors |
| `src/quiz.js` | `Quiz` class with `askQuestion()`, `renderProgressBar()`, `showResults()`, and getters `currentQuestion`, `totalQuestions`, `isComplete`, `progress` |
| `src/input.js` | Promise-based wrappers around `readline` with input validation |
| `src/colors.js` | `colorize()` plus convenience functions (`red`, `green`, `yellow`, `blue`, `cyan`, `magenta`, `bold`, `dim`, `success`, `error`, `warning`, `info`, `highlight`) |

---

## 📜 Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run the quiz (`node index.js`) |
| `npm test` | Run tests with the Node.js built-in test runner (`node --test`) |

---

## 🧪 Testing

The `npm test` script is configured to use the Node.js built-in test runner, but the repository does not currently include any test files.

```bash
# Run all tests
npm test
```

Test files named `*.test.js` (or placed in a `test/` directory) will be picked up automatically by `node --test`.

---

## 🤝 Contributing

1. Fork the repository
2. Create a new feature branch (`git checkout -b feature/your-feature-name`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature-name`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License, as declared in `package.json`.

---

*README generated by README Creator Agent*

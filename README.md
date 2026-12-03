# quiz-cli

> An interactive command-line quiz application built with JavaScript and Node.js.

[![JavaScript](https://img.shields.io/badge/language-JavaScript-yellow)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) [![Version](https://img.shields.io/badge/version-1.0.0-blue)](https://github.com/soumi-basu-91/test-app) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Usage](#-usage)
- [Question Bank](#-question-bank)
- [Project Structure](#-project-structure)
- [Scripts and Testing](#-scripts-and-testing)
- [Contributing](#-contributing)
- [License](#-license)

## 📖 About

`quiz-cli` is a terminal-based quiz application by Soumi Basu. It loads multiple-choice questions from a JSON question bank and guides you through choosing a category and quiz length, answering questions, and reviewing your results. It uses Node.js built-in modules and has no external package dependencies.

## ✨ Features

- Choose from JavaScript Basics, Node.js Fundamentals, and General Programming.
- Select a quiz length and answer shuffled questions.
- See your progress and score as you play.
- Review incorrect answers and their explanations at the end of a quiz.
- Play again without restarting the application.
- Use colored terminal output and interactive prompts with no external dependencies.

## ✅ Prerequisites

- Node.js **18 or later**
- npm, included with Node.js

## 🚀 Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/soumi-basu-91/test-app.git
   ```

2. Enter the directory containing `package.json`:

   ```bash
   cd test-app/test-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

   The project currently has no external dependencies; this command prepares the local npm environment.

## ▶️ Usage

From the repository root, start the quiz with:

```bash
cd test-app
npm start
```

Follow the prompts to choose a category and quiz length, then answer each question in the terminal. When the quiz ends, the application displays your results and lets you review incorrect answers.

## 📝 Question Bank

The question bank is stored in `data/questions.json`. It currently includes three categories—JavaScript Basics, Node.js Fundamentals, and General Programming—with five multiple-choice questions in each. Questions include answer indices and explanations, which the application uses to evaluate answers and provide review feedback.

When adding or editing questions, follow the existing JSON structure and answer-index convention in `data/questions.json`. Keep the JSON valid and include the fields expected by the quiz logic.

## 🗂️ Project Structure

```text
test-app/
├── index.js              # CLI entry point and quiz flow
├── package.json          # Package metadata and npm scripts
├── data/
│   └── questions.json    # Categories and multiple-choice questions
└── src/
    ├── quiz.js           # Shuffling, scoring, progress, results, and review
    ├── input.js          # Readline prompts and input validation
    └── colors.js         # ANSI terminal color and style utilities
```

## 🧰 Scripts and Testing

Run the application:

```bash
npm start
```

Run the test command:

```bash
npm test
```

`npm test` invokes Node.js's built-in test runner with `node --test`. There are currently no test files in the repository, so the command does not run a project test suite.

## 🤝 Contributing

Contributions are welcome. To propose a change:

1. Fork the repository.
2. Create a branch for your change:

   ```bash
   git checkout -b feature/your-change
   ```

3. Make your changes and verify the application with `npm start`.
4. Commit and push your branch.
5. Open a pull request describing the change.

## 📄 License

This project declares the **MIT License** in `package.json`. The repository does not currently include a separate `LICENSE` file.

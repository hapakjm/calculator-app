# Calculator App

A simple, responsive calculator web application built progressively with **HTML**, **CSS**, and **vanilla JavaScript** to practice and improve web development skills.

![Simple Calculator App Screenshot](./public/screenshots/simple-calculator-screenshot.png)

## Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
<!-- - [License](#license) -->
- [Contact](#contact)

## About the Project

This project is a hands-on learning exercise focused on building a real-world frontend workflow from scratch—covering semantic HTML, CSS Grid/Flexbox layouts, vanilla JavaScript state management, and clean Git habits.

<!-- - **Live Demo:** [https://your-demo-url.example.com](https://your-demo-url.example.com) _(placeholder)_ -->

- **Repository:** [https://github.com/hapakjm/calculator-app](https://github.com/hapakjm/calculator-app)

## Features

- [x] Responsive calculator card layout centered in the viewport
- [x] Two-line display area (expression history + current value)
- [x] 4×5 keypad grid with accessible button labels (`aria-label`)
- [x] Hover, active, and focus-visible states
- [x] Button-driven basic arithmetic operations (`+`, `−`, `×`, `÷`)
- [x] Clear (`AC`), delete (`DEL`), decimal (`.`), and percent (`%`) controls
- [ ] Reliable decimal and percent calculations, plus input edge cases
- [ ] Keyboard input support
- [ ] Light / dark theme toggle

## Tech Stack

- **HTML5** — Semantic markup and accessibility
- **CSS3** — Flexbox, CSS Grid, and custom properties
- **Vanilla JavaScript** — Button input, expression handling, and arithmetic evaluation
- **Vite** — Local development server and production bundler

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (included with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/hapakjm/calculator-app.git
   ```
2. Navigate into the project directory:
   ```bash
   cd calculator-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Available Scripts

| Command           | Description                                |
| :---------------- | :----------------------------------------- |
| `npm run dev`     | Starts the Vite development server         |
| `npm run build`   | Builds the app for production into `dist/` |
| `npm run preview` | Previews the production build locally      |

## Project Structure

```text
calculator-app/
├── public/
│   ├── calculator-layout-references/  # Design & layout references
│   └── screenshots/                   # App preview screenshots
├── src/
│   ├── main.js                       # Calculator input and calculation logic
│   └── style.css                      # Theme variables, layout, and button styles
├── index.html                         # Calculator markup and structure
├── package.json                       # Project metadata and scripts
└── README.md                          # Project documentation
```

## Roadmap

- [ ] Improve calculation and input edge cases (decimals, percent, delete after equals, divide by zero)
- [ ] Add keyboard shortcuts
- [ ] Add unit tests for calculation logic _(optional)_
- [ ] Deploy live demo (e.g., GitHub Pages or Vercel)

## Contributing

This is primarily a personal learning project, but suggestions and feedback are welcome:

1. Fork the repository
2. Create a feature branch (`git checkout -b feat/your-feature`)
3. Commit your changes (`git commit -m "feat: add your feature"`)
4. Push to the branch (`git push origin feat/your-feature`)
5. Open a Pull Request

<!-- ## License -->

<!-- Licensed under the **MIT License** _(add a `LICENSE` file when ready to publish)_. -->

## Contact

- **Name:** Kelvin Hapa
- **LinkedIn:** [@hapakjm](https://linkedin.com/in/hapakjm/)
- **GitHub:** [@hapakjm](https://github.com/hapakjm)

# NovaCalc

A clean, lightweight calculator built with plain HTML, CSS, and JavaScript. No frameworks, no dependencies.

![NovaCalc screenshot](File.jpg)
**Live demo:** https://slimandiv-prog.github.io/NovaCalc/

## Features

- Basic operations: addition, subtraction, multiplication, division
- Correct operator precedence (`2+3*4` = `14`)
- Parentheses support (`2*(3+4)` = `14`)
- Percent support (`50%` = `0.5`)
- Negative numbers (`-5`, `3*-2`)
- Calculation history (last 10 results), click an item to reuse its result
- Dark and light theme toggle
- Keyboard support
- Friendly error handling (division by zero, invalid input)
- Responsive layout and accessible buttons

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `0-9`, `+ - * / ( ) . %` | Type into the display |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete the last character |
| `Delete` or `Escape` | Clear the display |

## Getting started

No build step is needed.

```bash
git clone https://github.com/slimandiv-prog/NovaCalc.git
cd NovaCalc
```

Then open `index.html` in your browser.

## Project structure

```text
.
├── .gitignore
├── File.jpg
├── index.html
├── LICENSE
├── README.md
├── script.js
└── style.css
```

## How it works

The calculator does not use `eval()`. Instead, `script.js`:

1. Solves the innermost parentheses first.
2. Splits each expression into numbers and operators.
3. Applies `*` and `/` before `+` and `-`.
4. Formats the result to avoid floating-point issues such as `0.1 + 0.2`.

## License

This project is licensed under the [MIT License](LICENSE).

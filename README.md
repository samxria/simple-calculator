# simple-calculator
A responsive web-based calculator built with HTML, CSS, and JavaScript. Designed with a soft pink aesthetic, it supports standard arithmetic operations, percentage conversions, sign toggling, and error handling.

https://github.com/user-attachments/assets/85821c9f-69d3-4ab6-8600-d53e3297970c

## Features

- **Basic Arithmetic:** Addition (`+`), subtraction (`-`), multiplication (`x`), and division (`÷`) with readable display symbols mapped cleanly to JavaScript evaluation operators.
- **Utility Controls:**
  - **All Clear (`AC`):** Resets the display.
  - **Backspace:** Removes the last entered character from the display.
  - **Percentage (`％`):** Converts values into decimal percentages (`/100`).
  - **Sign Toggle (`+/-`):** Switches the current expression between positive and negative.
- **Error Recovery:** Displays `ERROR` for invalid expressions and automatically clears the message on the next button press.
- **Interactive UI:** CSS Grid 4-column button layout styled with hover transitions, press feedback, and Font Awesome icons.

## Tech Stack
```text
- HTML5 – Semantic structure and Font Awesome icon integration
- CSS3 – Flexbox centering, CSS Grid keypad layout, custom color palette, and interactive button states
- JavaScript – DOM manipulation, string parsing, and expression evaluation
```
## Project Structure

```text
calculator-project/
├── index.html      # Main HTML structure and calculator keypad markup
├── style.css       # Styling, layout, and button hover/active animations
├── script.js       # Calculator logic, symbol mapping, and error handling
└── README.md       # Project documentation
```
## Getting Started - Install locally
### Open Terminal, then type command: 
```text
git clone https://github.com/)samxria/simple-calculator.git
```
### Go to project folder:
```text
cd <simple-calculator> 
```

### Open in your browser:
Double-click index.html or open it with a local server (such as the Live Server extension in VS Code)

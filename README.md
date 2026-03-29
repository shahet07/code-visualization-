# Code Orbit Visualizer

Code Orbit Visualizer is a browser-based code learning app.

It lets you paste code and then:

- see the code in a 3D visualizer,
- hover each line to understand what it is doing,
- view simple explanations in beginner-friendly language,
- rotate the code structure in the visual scene,
- explore JavaScript, Python, and React examples.

## What It Does

- Accepts pasted code in the browser
- Breaks the code into important parts like:
  - imports
  - functions
  - loops
  - conditions
  - returns
  - calls
- Draws those parts as animated 3D blocks on a canvas
- Connects related blocks together
- Highlights matching code lines and visual blocks on hover
- Explains each line in simple words

## Files

- `index.html`: App layout
- `styles.css`: Styling, colors, and visual effects
- `app.js`: Code parsing, hover behavior, 3D rendering, and explanations

## Run Locally

```bash
cd "/Users/shahet07/Documents/New project"
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080/index.html
```

You can also open `index.html` directly in a browser.

## How To Use

1. Paste your code into the input box.
2. Click `Explain my code`.
3. Hover lines in the line helper.
4. Hover or click blocks in the 3D view.
5. Drag inside the 3D view to rotate the structure.

## Current Focus

This project is built to make code easier to understand visually, especially for beginners.

The explanations are intentionally simple and the parser is lightweight, so the app focuses on learning and code shape rather than full compiler-level accuracy.

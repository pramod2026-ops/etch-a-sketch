# etch-a-sketch

A little drawing grid you can sketch on with a mouse, pen, or touch input, built while going through [The Odin Project](https://www.theodinproject.com/).

## What it does

- Move a pointer over the grid to draw — each square gets a bit darker each time you pass over it
- Choose a new grid size from 1 to 100 whole squares per side
- The square grid scales to fit smaller screens

## How I built it

The grid is built from divs created in JavaScript and arranged with Flexbox. Its cell sizes adapt to the container, so the board stays square as the screen changes size.

Each square starts with a random color. Every pointer interaction gives it a new random RGB color and adds 10% black shading, so repeated interactions darken it to black.

## What I learned

- Creating and appending elements to the DOM with JavaScript
- Building a responsive grid with Flexbox
- Using one pointer event listener for the whole board

## Live demo

[ETCH-A-Sketch](https://pramod2026-ops.github.io/etch-a-sketch/)

## Screenshot

![Etch-a-Sketch screenshot](./images/etch4.png)

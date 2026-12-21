# Random-Name-Picker

## Project Overview

The Random Name Picker is a simple JavaScript-based application that allows users to add multiple names to a list and randomly select one name from the available list.

This project is created to practise JavaScript fundamentals, DOM manipulation, array methods, event handling, and random number generation.

## Features

- **Add Name:** Add names to the list using an input field.
- **Display Names:** Display all added names dynamically.
- **Delete Name:** Remove individual names from the list.
- **Random Name Selection:** Pick a random name from the available list.
- **Input Validation:** Prevent users from adding empty names.
- **Empty List Validation:** Display an alert if users try to pick a name without adding any names.
- **Dynamic UI Updates:** Automatically update the displayed list whenever a name is added or deleted.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## JavaScript Concepts Covered

1. **DOM Manipulation:** Used `getElementById()`, `createElement()`, `append()`, and `innerHTML` to dynamically update HTML elements.
2. **Event Handling:** Used `addEventListener()` to handle button click events.
3. **Arrays:** Used an array to store and manage multiple usernames.
4. **Array Methods:** Used `push()`, `map()`, and `splice()` to add, display, and delete names.
5. **Math Object:** Used `Math.random()` and `Math.floor()` to generate a random array index.
6. **Conditional Statements:** Used `if` conditions to validate user input and check whether the array is empty.
7. **Functions:** Created reusable functions to display names and update the UI.
8. **String Methods:** Used `trim()` to remove unnecessary whitespace from user input.
9. **Template Literals:** Used template literals to dynamically display selected names.
10. **Input Handling:** Used the `.value` property to get and clear input field values.

## How It Works

1. Enter a name in the input field.
2. Click the **Add** button to store the name in the array.
3. All added names are displayed dynamically.
4. Click the **Delete** button to remove a particular name.
5. Click the **Showname** button to randomly select a name from the list.
6. The selected name is displayed on the screen.

## Project Structure

```text
Random-Name-Picker/
│
├── index.html
├── style.css
└── script.js
```

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.
4. Start adding names and try the random name selection feature.

## Learning Objective

The main objective of this project is to understand how JavaScript interacts with HTML elements, manages data using arrays, handles user events, and dynamically updates the user interface without refreshing the page.

---

**Project Status:** Running.

**Developed for:** JavaScript Practice Project

# Day 8 — Terms and Definitions

Each term uses this format:
- **Term — Definition**
- **Example**
- **Analogy**

## JavaScript foundations

### JavaScript — A programming language used to add behavior and logic to websites and applications.
**Example**
```js
const message = "Hello, class!";
console.log(message);
```
**Analogy:** HTML is a house's structure, CSS is its appearance, and JavaScript is the electricity and controls that make things happen.

### Code — Instructions written for a computer to follow.
**Example**
```js
const total = 5 + 3;
console.log(total);
```
**Analogy:** Code is a recipe: the computer follows the instructions.

### Statement — An instruction that performs an action.
**Example**
```js
const score = 90;
```
**Analogy:** One step on a checklist.

### Expression — Code that evaluates to a value.
**Example**
```js
5 + 3
```
**Analogy:** A math problem that produces an answer.

### Syntax — The rules for writing valid code.
**Example**
```js
const studentName = "Jordan";
```
**Analogy:** Grammar and punctuation in a written language.

### Variable — A named reference to a value.
**Example**
```js
const score = 90;
```
**Analogy:** A labeled container that helps identify stored information.

### `const` — Declares a variable that cannot be reassigned.
**Example**
```js
const course = "JavaScript";
```
**Analogy:** A label that cannot be moved to point to a different container. Objects and arrays declared with `const` can still have their contents changed.

### `let` — Declares a variable that can be reassigned.
**Example**
```js
let attempts = 1;
attempts = 2;
```
**Analogy:** A scoreboard whose displayed number can be updated.

### String — Text data written inside quotation marks.
**Example**
```js
const language = "JavaScript";
```
**Analogy:** A written message on a sign.

### Number — A data type used for numeric values.
**Example**
```js
const hours = 12;
```
**Analogy:** A count or measurement on a form.

### Boolean — A value that is either `true` or `false`.
**Example**
```js
const isComplete = true;
```
**Analogy:** A switch with two basic states: on or off.

### `undefined` — A value used when a variable has not been assigned a value or a requested object property does not exist.
**Example**
```js
const project = { name: "Portfolio" };
console.log(project.category);
```
**Analogy:** Opening a labeled drawer and finding that the requested item is not there.

## Arrays and objects

### Array — An ordered list of values stored in one variable.
**Example**
```js
const colors = ["red", "blue", "green"];
```
**Analogy:** A row of numbered storage spaces.

### Element / Item — One value inside an array.
**Example**
```js
const colors = ["red", "blue"];
console.log(colors[0]);
```
**Analogy:** One object in one storage space.

### Index — The position of an item in an array; the first index is zero.
**Example**
```js
const colors = ["red", "blue"];
console.log(colors[0]);
```
**Analogy:** A seat number in a row, beginning with seat zero.

### Length — The number of elements in an array or characters in a string.
**Example**
```js
const colors = ["red", "blue", "green"];
console.log(colors.length);
```
**Analogy:** The total number of occupied spaces.

### Object — A value that groups related information into named properties.
**Example**
```js
const project = { name: "Portfolio", category: "frontend" };
```
**Analogy:** A project record with labeled fields.

### Property — A named value stored inside an object.
**Example**
```js
console.log(project.name);
```
**Analogy:** One labeled field on a form, such as Name or Department.

### Dot notation — A way to access an object's property using a dot.
**Example**
```js
console.log(project.name);
```
**Analogy:** Open the project record, then read its name field.

### Array of objects — An array where each item is an object.
**Example**
```js
const projects = [
  { name: "Portfolio", category: "frontend" },
  { name: "API", category: "backend" }
];
```
**Analogy:** A stack of project forms that share the same fields.

### Iteration — Repeating an operation while moving through items in a collection.
**Example**
```js
["red", "blue"].forEach(function (color) {
  console.log(color);
});
```
**Analogy:** Checking every record in a stack, one at a time.

### Loop — A programming structure that repeats instructions.
**Example**
```js
for (let count = 0; count < 3; count++) {
  console.log(count);
}
```
**Analogy:** Repeating a checklist step for each person in a group.

## Functions and callbacks

### Function — A reusable block of code designed to perform a task.
**Example**
```js
function greet() {
  console.log("Welcome!");
}
greet();
```
**Analogy:** A tool designed for a particular job that can be used again.

### Function call — The act of running a function.
**Example**
```js
greet();
```
**Analogy:** Picking up a tool and using it; defining the function only creates the tool.

### Parameter — A named input listed in a function definition.
**Example**
```js
function greet(name) {
  console.log(`Welcome, ${name}`);
}
```
**Analogy:** An empty field on a form waiting for information.

### Argument — The actual value supplied when a function is called.
**Example**
```js
greet("Jordan");
```
**Analogy:** The information written into the form's field.

### Callback — A function passed to another function so the receiving function can call it.
**Example**
```js
const names = ["Chris", "Jordan"];
names.forEach(function (name) {
  console.log(name);
});
```
**Analogy:** A task card handed to a worker to complete at the appropriate time.

### Return value — The value a function sends back using `return`.
**Example**
```js
function double(number) {
  return number * 2;
}
const answer = double(5);
```
**Analogy:** The finished product handed back to the person who requested it.

### `return` — Ends the current function execution and sends a value back to the caller.
**Example**
```js
function add(a, b) {
  return a + b;
}
```
**Analogy:** Handing the completed result back across the counter.

### `console.log()` — Displays information in the console.
**Example**
```js
console.log("The program started.");
```
**Analogy:** Reading information aloud so it can be inspected. It does not automatically return a value from a function.

## Array methods

### Method — A function associated with a value or object.
**Example**
```js
const colors = ["red", "blue"];
colors.forEach(function (color) {
  console.log(color);
});
```
**Analogy:** A tool available on a particular object or type of data.

### `forEach()` — Calls a callback once for each array item.
**Example**
```js
const names = ["Chris", "Jordan", "Taylor"];
names.forEach(function (name) {
  console.log(name);
});
```
**Analogy:** A supervisor visits every person on a roster and performs an action for each one.

### `map()` — Calls a callback for each item and builds a new array from the values returned by the callback.
**Example**
```js
const numbers = [1, 2, 3];
const doubled = numbers.map(function (number) {
  return number * 2;
});
```
**Analogy:** A production line transforms every item and places each new version into a new row.

### `filter()` — Builds a new array containing items whose callback result is truthy.
**Example**
```js
const numbers = [2, 5, 8, 10];
const largeNumbers = numbers.filter(function (number) {
  return number > 5;
});
```
**Analogy:** A team reviews applications and keeps only those that meet the requirements.

### Method chaining — Calling one method after another, using the previous method's result.
**Example**
```js
const completedNames = projects
  .filter(function (project) {
    return project.complete === true;
  })
  .map(function (project) {
    return project.name;
  });
```
**Analogy:** An assembly line where one station selects items and the next station transforms them.

### Mutation — Changing existing data instead of creating a separate replacement.
**Example**
```js
const names = ["Chris", "Jordan"];
names.push("Taylor");
```
**Analogy:** Editing the original form instead of making a new copy.

## Conditions and operators

### Condition — An expression used to decide whether something is true or false.
**Example**
```js
const isAdult = age >= 18;
```
**Analogy:** A checkpoint with a rule that must be checked.

### Comparison operator — An operator that compares two values.
**Example**
```js
console.log(8 > 5);
```
**Analogy:** Comparing two measurements against a requirement.

### `===` — Strict equality; checks whether two values are equal without converting their types.
**Example**
```js
console.log(5 === 5);
```
**Analogy:** Checking whether two ID cards match exactly.

### `!==` — Strict inequality; checks whether two values are not equal.
**Example**
```js
console.log(5 !== 3);
```
**Analogy:** Checking whether two ID cards do not match.

### `>` — Greater-than operator.
**Example**
```js
console.log(8 > 5);
```
**Analogy:** Asking whether one measurement is higher than another.

### `<` — Less-than operator.
**Example**
```js
console.log(3 < 5);
```
**Analogy:** Asking whether one measurement is lower than another.

### `>=` — Greater-than-or-equal operator.
**Example**
```js
console.log(5 >= 5);
```
**Analogy:** Meeting a target exactly or exceeding it.

### `<=` — Less-than-or-equal operator.
**Example**
```js
console.log(4 <= 5);
```
**Analogy:** Being below a limit or exactly at the limit.

### Logical operator — An operator that combines or reverses Boolean conditions.
**Example**
```js
const qualifies = isComplete && isUnder25Hours;
```
**Analogy:** Decision rules that combine checkpoint results.

### `&&` — AND; both sides must be true for the combined condition to be true.
**Example**
```js
const qualifies = isComplete && isUnder25Hours;
```
**Analogy:** You need both a valid ID and a ticket to enter.

### `||` — OR; at least one side must be true for the combined condition to be true.
**Example**
```js
const canEnter = isAdmin || isOwner;
```
**Analogy:** Either an administrator badge or an owner badge grants entry.

### `!` — NOT; reverses a Boolean value.
**Example**
```js
const isNotComplete = !isComplete;
```
**Analogy:** Flipping yes to no or no to yes.

## Debugging and engineering

### Bug — A flaw that causes software to behave incorrectly.
**Example**
```js
const shouldKeep = score < 5; // Incorrect if the requirement is score > 5.
```
**Analogy:** A fault in a process that causes the wrong result.

### Debugging — Finding, understanding, and correcting a bug.
**Example**
```js
console.log("Value being checked:", score);
```
**Analogy:** Troubleshooting a vehicle by checking symptoms and evidence instead of replacing random parts.

### Error message — Information from a tool or runtime describing a problem.
**Example**
```js
console.error("Project data is missing.");
```
**Analogy:** A warning report pointing toward an issue.

### Syntax error — A problem with code structure or language rules that prevents code from being parsed correctly.
**Example**
```js
// Missing closing parenthesis:
// console.log("Hello";
```
**Analogy:** A sentence missing punctuation needed to make the instruction valid.

### Logic error — Code that runs but produces the wrong result because the instructions are incorrect.
**Example**
```js
const shouldKeep = score < 5; // Wrong if the requirement is score greater than five.
```
**Analogy:** The instructions are clear, but they tell the worker to do the wrong task.

### Runtime error — An error that occurs while a program is running.
**Example**
```js
const project = null;
// project.name would cause a runtime error.
```
**Analogy:** A machine starts but stops when it reaches a step it cannot complete.

### Breakpoint — A marker that pauses code execution at a chosen line in a debugger.
**Example**
```js
const total = 12;
debugger;
const doubled = total * 2;
```
**Analogy:** A pause button that lets you inspect a process.

### Step Over — Runs the current line and moves to the next without entering a called function.
**Example:** Use Step Over while moving line by line through a function in VS Code.
**Analogy:** Watching the next process step without opening every tool used inside it.

### Step Into — Moves into a function call so you can inspect its internal steps.
**Example:** Use Step Into to inspect a callback or helper function.
**Analogy:** Opening a machine to inspect the smaller steps happening inside.

### Test case — A specific input and expected outcome used to check behavior.
**Example:** Input `[2, 8]`; expected output for values greater than five is `[8]`.
**Analogy:** A practice scenario used to confirm that a process works.

### Edge case — An unusual or boundary input that may reveal a problem.
**Example**
```js
const emptyProjects = [];
console.log(emptyProjects.filter(function (project) {
  return project.complete === true;
}));
```
**Analogy:** Testing equipment at the edge of its operating limits.

### Root cause — The underlying reason a problem happened.
**Example:** A filter returns no matches because the code uses a misspelled property name.
**Analogy:** The actual source of a leak, not just the water on the floor.

### Verification — Testing a change to confirm that it solved the problem.
**Example:** Run the corrected function and compare its output with the expected result.
**Analogy:** Checking that a repair works before returning equipment to service.

### Refactoring — Improving code structure or readability without intentionally changing its behavior.
**Example**
```js
const isComplete = project.complete === true;
const isQuick = project.hours < 25;
return isComplete && isQuick;
```
**Analogy:** Reorganizing a workspace so the same work can be done more clearly.

### Maintainability — How easily developers can understand, fix, and improve software over time.
**Example:** Clear names, small functions, useful comments, and tests improve maintainability.
**Analogy:** Labeled wiring and documentation make it easier for the next technician to work safely.

### Readability — How easily a person can understand code by looking at it.
**Example**
```js
const completedProjects = projects.filter(function (project) {
  return project.complete === true;
});
```
**Analogy:** A well-organized instruction manual with clear headings and steps.

### Edge-case testing — Testing empty, missing, unusual, and boundary values in addition to ordinary inputs.
**Example:** Test a filter with an empty array and a project missing its category.
**Analogy:** Testing normal operation and the conditions most likely to expose weaknesses.

## Quick method selection

| Requirement | Method | Reason |
|---|---|---|
| Print every project | `forEach()` | Performs an action for every item. |
| Create a list of project names | `map()` | Transforms each object into a name. |
| Keep only completed projects | `filter()` | Selects items that pass a condition. |
| Select completed projects, then list names | `filter()` + `map()` | Selects first, transforms second. |

**Memory aid**
- `forEach()` = DO something.
- `map()` = TRANSFORM every item.
- `filter()` = SELECT matching items.

## Check your understanding

1. Which method prints every name?
2. Which method creates a new array of uppercase names?
3. Which method keeps scores above 70?
4. What is the difference between a parameter and an argument?
5. Why does `map()` need a returned value to create useful transformed results?
6. What can `undefined` tell you about an object property?
7. What is the difference between a syntax error and a logic error?
8. Why compare expected output with actual output?
9. What is a root cause?
10. Why test an empty array?

Explain answers in your own words. The goal is understanding, not memorizing.

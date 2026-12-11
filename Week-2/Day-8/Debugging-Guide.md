# JavaScript Debugging Guide
## From beginner problem-solving to strong engineering habits

Debugging is not guessing until code works. It is a repeatable process: understand the problem, collect evidence, find the cause, make a focused correction, and verify the result.

A strong engineer is not someone who never makes mistakes. A strong engineer can investigate mistakes calmly, explain the cause, test a solution, and prevent the same problem from returning.

## 1. The debugging process

1. **Read the requirement.** What must the program do?
2. **Predict the result.** Write down what you expect before running the code.
3. **Run the program.** Record what actually happens.
4. **Compare.** Identify the difference between expected and actual results.
5. **Inspect.** Check the input, variables, callback values, conditions, and return values.
6. **Find the root cause.** Identify the specific reason for the incorrect behavior.
7. **Change one thing.** Avoid changing many lines at once.
8. **Run it again.** Check whether the correction worked.
9. **Test edge cases.** Try empty data, boundary values, and unexpected values.
10. **Explain the fix.** Be able to describe the cause and why the correction works.

**Analogy:** Troubleshooting code is like diagnosing a vehicle. You inspect symptoms and test likely causes instead of replacing random parts.

## 2. Tools for collecting evidence

### `console.log()`
**Definition:** Prints values or messages in the console.

**Example:**
```js
const score = 88;
console.log("Score being checked:", score);
```

**Analogy:** Asking someone to read a measurement out loud so you can verify it.

### `console.table()`
**Definition:** Displays arrays or objects in a table when the environment supports it.

**Example:**
```js
const learner = { name: "Jordan", score: 88 };
console.table([learner]);
```

**Analogy:** Putting records into a spreadsheet so patterns are easier to see.

### `console.error()`
**Definition:** Prints an error message that stands out from ordinary output.

**Example:**
```js
console.error("The project category is missing.");
```

**Analogy:** Marking an important issue in a work log.

### `debugger`
**Definition:** Pauses code execution when developer tools or a debugger are attached.

**Example:**
```js
const total = 12;
debugger;
const doubled = total * 2;
```

**Analogy:** Pausing a video so you can inspect exactly what is happening.

## 3. Common beginner bugs

### Wrong comparison operator
**Symptom:** The wrong items are returned.

**Example:**
```js
const numbers = [2, 4, 6, 8];
const result = numbers.filter(function (number) {
  return number < 5;
});
```
If the requirement is to keep numbers greater than five, the comparison is reversed. Change `<` to `>`.

**Analogy:** You told a worker to keep packages lighter than five pounds when the actual requirement was heavier than five pounds.

### Missing `return`
**Symptom:** `map()` produces an array of `undefined` values.

**Example with a bug:**
```js
const values = [1, 2, 3];
const result = values.map(function (value) {
  value * 2;
});
```

**Correction:**
```js
const result = values.map(function (value) {
  return value * 2;
});
```

**Analogy:** A worker completes a calculation but never hands the result back.

### Incorrect property name
**Symptom:** A property displays `undefined` or a filter returns no matches.

**Example:**
```js
const project = { name: "Portfolio", category: "frontend" };
console.log(project.catagory);
```
The correct spelling is `category`.

**Analogy:** Looking for a file under the wrong folder name.

### Confusing `=` and `===`
- `=` assigns a value.
- `===` checks strict equality.

**Example:**
```js
const status = "complete";
console.log(status === "complete");
```

**Analogy:** `=` writes a label; `===` checks whether a label matches.

### Choosing the wrong array method
- `forEach()` performs an action for each item.
- `map()` transforms each item and returns a new array.
- `filter()` selects items that pass a test and returns a new array.

**Analogy:** `forEach()` checks every record, `map()` makes a transformed version of every record, and `filter()` keeps only records that meet a rule.

## 4. Debugging callbacks

A callback is a function passed to another function so that it can be called during that operation.

When debugging a callback, ask:
1. Which array is being processed?
2. What is the current item?
3. What do the callback parameters represent?
4. What calculation or condition is performed?
5. What value does the callback return?
6. How does the array method use that return value?

**Example:**
```js
const scores = [4, 7, 9];

const passingScores = scores.filter(function (score) {
  console.log("Current score:", score);
  const passed = score >= 7;
  console.log("Passed condition:", passed);
  return passed;
});

console.log("Final result:", passingScores);
```

`filter()` keeps a score when the callback returns a truthy value.

## 5. Use the VS Code debugger

1. Open the project folder in VS Code.
2. Open the JavaScript file.
3. Click beside a line number to set a breakpoint.
4. Open **Run and Debug**.
5. Start the current Node.js file. Choose the Node.js debugger if prompted.
6. When execution pauses, inspect the Variables panel.
7. Use **Step Over** to execute the next line without entering a function.
8. Use **Step Into** to inspect a function or callback.
9. Use **Continue** to run until the next breakpoint.
10. Remove breakpoints when finished.

Inspect the input array, current callback item, condition results, returned value, and final result.

## 6. Grow from beginner to strong engineer

### Beginner — Learn to read code
- Identify variables, functions, arrays, objects, and conditions.
- Read code line by line.
- Use `console.log()` to inspect values.
- Correct simple syntax, spelling, and comparison mistakes.
- Explain what each line is intended to do.

### Developing — Understand behavior
- Trace data from input to output.
- Inspect callback parameters and return values.
- Break complex conditions into smaller Boolean variables.
- Test ordinary, empty, boundary, and unexpected inputs.
- Use breakpoints and the VS Code debugger.

### Job-ready — Fix problems safely
- Reproduce a problem before changing code.
- Identify the smallest likely cause.
- Make one focused change at a time.
- Test the expected behavior and nearby edge cases.
- Check that the fix did not break another feature.
- Write clear commit messages and explain important decisions.
- Ask for code review when appropriate.

### Strong engineer — Prevent repeat problems
- Write readable code with meaningful names.
- Add automated tests for important behavior.
- Review logs and error messages instead of ignoring them.
- Consider empty arrays, missing properties, unexpected types, and boundary values.
- Think about security, performance, accessibility, and maintainability.
- Share lessons learned so the team can avoid repeating mistakes.

Engineering skill grows through careful practice, honest testing, clear communication, and learning from mistakes.

## 7. Debugging worksheet

For each bug, record:

- **Requirement:** What should the code do?
- **Expected result:** What should the output look like?
- **Actual result:** What happened?
- **Evidence:** Which values or lines did you inspect?
- **Root cause:** What specifically caused the problem?
- **Fix:** What did you change?
- **Verification:** What did you run to prove the fix?
- **Prevention:** What test, clearer name, or check could prevent it next time?

## 8. Student practice

1. Correct the comparison operator in `Basic.js`.
2. Explain why the missing-return example produces `undefined`.
3. Fix both bugs in the challenge in `Complex.js`.
4. Explain why `catagory` does not find `category`.
5. Add logging to show the project and each condition result.
6. Test the function with an empty array.
7. Write a short explanation of the bug, evidence, and fix.

**Engineering rule:** Do not randomly change lines until the program works. Observe, form a reasoned explanation, test that explanation, make a focused correction, and verify the result.

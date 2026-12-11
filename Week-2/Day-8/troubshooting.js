/*
STUDENT TROUBLESHOOTING LAB — HTML + JAVASCRIPT

INSTRUCTIONS
For EVERY challenge, complete:
PURPOSE: Why is this code or HTML element needed?
LOGIC: How should it work, and how does it connect to the page?
ERRORS FOUND: Identify each problem.
FIX: Correct the code.
TEST: Explain how you verified the correction.
EXPECTED RESULT: State what should happen.

Required code comment format:
// PURPOSE: Explain why this code is needed.
yourCodeHere();
// LOGIC: Explain how the code works and connects to the program.

Keep the broken examples. Add your corrected version below each challenge.
HTML examples are template strings. Copy each into a separate .html file to
run it in a browser.
*/


// ============================================================================
// 1. VARIABLE NAME / SYNTAX — BEGINNER
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX:
function challengeOne() {
  const studentName = "Jordan";
  console.log("Welcome, " + studentNme);
}
// TEST:
// EXPECTED: Welcome, Jordan


// ============================================================================
// 2. DATA TYPES / OPERATORS — BEGINNER
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Make the result the number 15, not the string "105".
function challengeTwo() {
  const firstNumber = 10;
  const secondNumber = "5";
  const total = firstNumber + secondNumber;
  console.log(total);
}
// TEST:
// EXPECTED: 15


// ============================================================================
// 3. CONDITIONS / COMPARISON — BEGINNER
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: An age of 18 or higher should be granted access.
function challengeThree(age) {
  if (age > 18) {
    console.log("Access granted");
  } else {
    console.log("Access denied");
  }
}
// TEST: challengeThree(18); challengeThree(17);
// EXPECTED: 18 -> Access granted; 17 -> Access denied


// ============================================================================
// 4. FUNCTIONS / RETURN — BEGINNER
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Return the full name instead of only printing it.
function challengeFour(firstName, lastName) {
  console.log(firstName + " " + lastName);
}
// TEST:
// EXPECTED: challengeFour("Jordan", "Lee") returns "Jordan Lee"


// ============================================================================
// 5. ARRAYS / FILTER — DEVELOPING
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Return scores that are 70 or higher.
function challengeFive(scores) {
  return scores.filter(function (score) {
    return score < 70;
  });
}
// TEST:
// EXPECTED: [55,70,82,68,95] -> [70,82,95]


// ============================================================================
// 6. CALLBACK / MISSING RETURN — DEVELOPING
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Return a new array with every number multiplied by 2.
function challengeSix(numbers) {
  return numbers.map(function (number) {
    number * 2;
  });
}
// TEST:
// EXPECTED: [2,4,6] -> [4,8,12]


// ============================================================================
// 7. OBJECT PROPERTY SPELLING — DEVELOPING
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Correct the property access. Do not rename the object property.
function challengeSeven() {
  const student = {
    name: "Jordan",
    email: "jordan@example.com"
  };
  console.log(student.emial);
}
// TEST:
// EXPECTED: jordan@example.com


// ============================================================================
// 8. HTML + DOM SELECTOR + EVENT LISTENER — DEVELOPING
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Make the JavaScript selector match the HTML id and handle the click.
const challengeEightHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Button Event Challenge</title>
</head>
<body>
  <h1>Button Challenge</h1>
  <button id="show-message">Show message</button>
  <p id="message">Waiting for a click.</p>
  <script>
    const button = document.querySelector("#showMessage");
    const message = document.querySelector("#message");
    button.addEventListener("click", function () {
      message.textContent = "The button works!";
    });
  </script>
</body>
</html>
`;
// TEST:
// EXPECTED: Clicking the button displays "The button works!"


// ============================================================================
// 9. HTML STRUCTURE / SEMANTIC ELEMENTS — DEVELOPING
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Repair the document language, nesting, and mismatched or missing tags.
const challengeNineHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Student Profile</title>
<body>
  <header>
    <h1>Student Profile</h2>
  </header>
  <main>
    <section>
      <h2>About Me</h3>
      <p>I am learning web development.
    </section>
  </main>
</body>
</html>
`;
// TEST:
// EXPECTED: Valid, correctly nested HTML with matching tags.


// ============================================================================
// 10. HTML LINKS / IMAGES / ATTRIBUTES — DEVELOPING
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Correct the image source attribute and provide meaningful alt text.
const challengeTenHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Links and Images</title>
</head>
<body>
  <a href="https://example.com" target="_blank">Visit example</a>
  <img scr="profile.png" alt="">
</body>
</html>
`;
// TEST:
// EXPECTED: Link navigates; image loads if file exists and has useful alt text.


// ============================================================================
// 11. HTML FORMS / LABELS / VALIDATION — DEVELOPING
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Connect the label to the input, use an email input, and require a value.
const challengeElevenHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Contact Form</title>
</head>
<body>
  <form>
    <label for="email-address">Email address</label>
    <input id="user-email" type="text" name="email">
    <button>Send</button>
  </form>
</body>
</html>
`;
// TEST:
// EXPECTED: Label focuses its input; browser validates required email input.


// ============================================================================
// 12. CSS / JAVASCRIPT FILE PATHS / SCRIPT LOADING — DEVELOPING
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Correct the stylesheet path and ensure JS runs after HTML is parsed.
// Assume index.html, styles.css, and app.js are in the same folder.
const challengeTwelveHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>External Files</title>
  <link rel="stylesheet" href="style.css">
  <script src="app.js"></script>
</head>
<body>
  <h1>External File Challenge</h1>
</body>
</html>
`;
// TEST:
// EXPECTED: styles.css and app.js load from the same folder; JS runs safely.


// ============================================================================
// 13. ASYNC JAVASCRIPT / FETCH / ERROR HANDLING — ADVANCED
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Await the response, check response.ok, parse JSON, and catch errors.
async function challengeThirteen(url) {
  const response = fetch(url);
  const data = response.json();
  console.log(data);
}
// TEST:
// EXPECTED: Parsed JSON is logged; network and HTTP errors are handled.


// ============================================================================
// 14. COMPLETE HTML + JAVASCRIPT DEBUGGING — ADVANCED
// PURPOSE:
// LOGIC:
// ERRORS FOUND:
// FIX: Inspect the label/input id, selectors, output selector, input conversion,
// empty input handling, and event listener.
const challengeFourteenHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hours Calculator</title>
</head>
<body>
  <h1>Study Hours Calculator</h1>
  <label for="hours">Hours studied</label>
  <input id="study-hours" type="number" min="0" step="1">
  <button id="calculate">Calculate</button>
  <p id="result">Enter your study hours.</p>
  <script>
    const hoursInput = document.querySelector("#hours");
    const calculateButton = document.querySelector("#calculate");
    const result = document.querySelector("#results");
    calculateButton.addEventListener("click", function () {
      const hours = hoursInput.value;
      const weeklyHours = hours * 7;
      result.textContent = "Weekly total: " + weeklyHours;
    });
  </script>
</body>
</html>
`;
// TEST:
// EXPECTED: Entering 2 displays "Weekly total: 14"; invalid/empty input
// displays a helpful validation message.


// ============================================================================
// 15. FINAL FULL-STACK REVIEW — JOB-READY CHECKLIST
// PURPOSE: Explain the purpose of the whole application.
// LOGIC: Explain the flow from HTML structure to user interaction and output.
//
// HTML DOCUMENT
// [ ] Doctype, language, charset, viewport, and title are correct.
// [ ] Semantic structure and heading order make sense.
// [ ] Elements are correctly nested and closed.
//
// HTML ACCESSIBILITY AND FORMS
// [ ] Labels connect to controls.
// [ ] Images have meaningful alt text.
// [ ] Links and buttons have meaningful names.
// [ ] Inputs use appropriate types and validation.
// [ ] Keyboard navigation works.
//
// CSS AND ASSETS
// [ ] Stylesheet path is correct.
// [ ] Selectors match class/id names in HTML.
// [ ] Images and assets load.
// [ ] Layout works on narrow and wide screens.
//
// JAVASCRIPT
// [ ] No syntax or spelling errors.
// [ ] Variables and data types are appropriate.
// [ ] Conditions use correct operators.
// [ ] Functions receive correct arguments and return expected values.
// [ ] Array methods match the task.
// [ ] DOM selectors match HTML ids/classes.
// [ ] Event listeners work.
// [ ] Input is validated.
// [ ] Async operations are awaited.
// [ ] Errors are handled.
//
// TESTING
// [ ] Normal values tested.
// [ ] Empty and unexpected values tested.
// [ ] Browser Console checked.
// [ ] Elements and Network tabs checked.
// [ ] Root cause and fix explained.
// [ ] Expected result compared with actual result.
//
// FINAL REFLECTION
// 1. Which bug took longest to find, and why?
// 2. What evidence identified the root cause?
// 3. How did you prove the fix worked?
// 4. What would you improve before releasing this to users?


// OPTIONAL: Uncomment these after fixing the relevant JavaScript challenges.
// challengeOne();
// challengeTwo();
// challengeThree(18);
// console.log(challengeFour("Jordan", "Lee"));
// console.log(challengeFive([55, 70, 82, 68, 95]));
// console.log(challengeSix([2, 4, 6]));
// challengeSeven();


// SUBMISSION
// - Submit this completed .js file.
// - Submit corrected standalone .html files for challenges 8–12 and 14.
// - Complete PURPOSE, LOGIC, ERRORS FOUND, FIX, and TEST for every challenge.
// - Do not submit code alone: explain why each fix works.

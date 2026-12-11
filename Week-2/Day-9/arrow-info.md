# Arrow Functions

---

## What Is an Arrow Function?

An arrow function is a shorter way to write a function in JavaScript. It was introduced in ES6 and is commonly used when writing modern JavaScript code.

Arrow functions are especially helpful when you want to write simple, readable code for things like:

- Array methods
- Event handlers
- Short callback functions
- Quick calculations

Instead of writing a full function declaration, you can write a shorter version using `=>`.

### Traditional Function

```javascript
function add(a, b) {
  return a + b;
}

console.log(add(2, 3)); // 5
```

### Arrow Function

```javascript
const add = (a, b) => {
  return a + b;
};

console.log(add(2, 3)); // 5

/* 
Some Differences are:
    1. function is replaced by const name = ....
    2. The function body is written after the => is placed.
    3. Some people feel that this is a often shorter and easier way to read the code. (Personal Opinions of Devs.)
*/
```
### Attempting to reassign the Arrow Function after being declared a "const"

```javascript
let add = (x - 3); 

// Using the const prior, blocks any attempt for reassignment, verify code with (testing) in console.log/ Terminal
```

---

## Why Use Arrow Functions?

Arrow functions are useful because they:

- reduce code length
- make callback functions easier to read
- work well with array methods
- keep code cleaner for simple logic

However, they are not always a perfect replacement for regular functions. One important difference is that arrow functions do not bind their own `this` value the same way normal functions do.

This means arrow functions are often used in:

- event listeners
- array callbacks
- utility functions
- small reusable operations

Regular functions are still useful when you need their own `this` value or more complex behavior.

---

## Basic Arrow Function Syntax

The general format is:

```javascript
const functionName = (parameter1, parameter2) => {
  return result;
};
```

If the function only has one expression, you can make it even shorter:

```javascript
const double = number => number * 2;

console.log(double(5)); // 10
```

This is called an implicit return. The value after the arrow is automatically returned.

### Example

```javascript
const greet = () => {
  console.log("Hello!");
};

greet();
```

### Another Example

```javascript
const sum = (a, b) => a + b;

console.log(sum(4, 6)); // 10
```

When there is only one line, the curly braces can be removed, and the return is implied.

---

## Arrow Functions vs Regular Functions

### Regular Function

```javascript
function sayHi() {
  console.log("Hi");
}

sayHi();
```

### Arrow Function

```javascript
const sayHi = () => {
  console.log("Hi");
};

sayHi();
```

Both versions work, but arrow functions are shorter and more modern.

### Important Concept

A function is a block of code that performs a task. An arrow function is just a cleaner way to write that block when the logic is simple.

---

## Arrow Functions and `this`

One of the biggest differences between regular functions and arrow functions is how they treat `this`.

### What is `this`?

In JavaScript, `this` is a special keyword that refers to the object or context that is currently executing the code. It does not always mean the same thing. Its value depends on how a function is called.

Think of `this` as a way to say:

- “Who is calling me?”
- “What object is currently in focus?”
- “What context should I use right now?”

This is one of the trickiest ideas in JavaScript, but it becomes much easier when you see how it behaves in different situations.

### `this` in a Regular Function

A normal function gets its own `this` value based on how it is called. In a method on an object, `this` usually points to that object.

```javascript
const person = {
  name: "Alex",
  greet: function () {
    console.log("Hi, " + this.name);
  }
};

person.greet(); // Hi, Alex
```

Here, `this` refers to `person`, because the function is being called as a method on the object.

### `this` in an Arrow Function

Arrow functions do not create their own `this`. Instead, they borrow `this` from the surrounding scope, also called the lexical scope.

```javascript
const person = {
  name: "Alex",
  greet: () => {
    console.log("Hi, " + this.name);
  }
};

person.greet(); // Hi, undefined
```

This example does not work the same way. The arrow function was created in the outer scope, so it does not get its own `this` value from `person`. It will use the `this` from wherever the object was defined, which is often the global scope or a parent function.

That means arrow functions are not the best choice when you want `this` to refer to the current object.

### Why This Matters

This is important because in JavaScript, object methods often need to access the object’s own data.

```javascript
const student = {
  firstName: "Maya",
  lastName: "Jordan",
  fullName: function () {
    return this.firstName + " " + this.lastName;
  }
};

console.log(student.fullName()); // Maya Jordan
```

In this example, `this` points to `student`, so the method can access `student.firstName` and `student.lastName`.

If we tried to write this with an arrow function:

```javascript
const student = {
  firstName: "Maya",
  lastName: "Jordan",
  fullName: () => {
    return this.firstName + " " + this.lastName;
  }
};

console.log(student.fullName()); // undefined undefined
```

The arrow function is not bound to `student`, so it may not behave as expected.

### Anonymous Functions vs Arrow Functions

An anonymous function is a function without a name, often used as a callback or assigned directly to a variable.

```javascript
const numbers = [1, 2, 3];

numbers.forEach(function (number) {
  console.log(number * 2);
});
```

This is an anonymous function expression. It is a normal function, so it gets its own `this` if used in a method-like context.

Now compare that with an arrow function:

```javascript
const numbers = [1, 2, 3];

numbers.forEach((number) => {
  console.log(number * 2);
});
```

Both work, but they are not identical in behavior.

Regular anonymous functions and arrow functions are similar in their purpose, but they differ in how they handle `this`, `arguments`, and scope.

### When to Use Which?

#### Use a regular function when

- you need `this` to refer to the current object
- you are writing an object method
- you need a function that has its own execution context
- you want the function to behave like a traditional JavaScript function

```javascript
const car = {
  speed: 50,
  increaseSpeed: function () {
    this.speed += 10;
    console.log(this.speed);
  }
};

car.increaseSpeed();
```

#### Use an arrow function when

- you want a shorter callback
- you are working with array methods like `map()`, `filter()`, and `forEach()`
- you do not need `this` to be dynamic
- you want to inherit the surrounding scope

```javascript
const prices = [10, 20, 30];

const doubled = prices.map((price) => price * 2);
console.log(doubled); // [20, 40, 60]
```

### Simple Rule

- Use a regular function when you need `this`.
- Use an arrow function when you want a short, readable callback and do not need a new `this`.

---

## Arrow Functions With Array Methods

Arrow functions are very common with array methods because they make the code shorter and easier to read.

### `forEach()`

`forEach()` runs a function for each item in an array.

```javascript
const fruits = ["apple", "banana", "orange"];

fruits.forEach((fruit) => {
  console.log(fruit);
});
```

### `map()`

`map()` creates a new array by transforming each item.

```javascript
const numbers = [1, 2, 3, 4];

const doubled = numbers.map((number) => number * 2);

console.log(doubled); // [2, 4, 6, 8]
```

### `filter()`

`filter()` keeps only the items that pass a condition.

```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter((number) => number % 2 === 0);

console.log(evenNumbers); // [2, 4, 6]
```

### Why These Are Helpful

Arrow functions make array operations easier to read:

```javascript
const students = ["Ava", "Milo", "Kai"];

const names = students.map((student) => student.toUpperCase());
console.log(names);
```

This reads naturally: “Take each student and uppercase their name.”

---

## Practice: The 3 Most Important Rules

When working with arrow functions, remember these rules:

1. Use `const` when assigning a function to a variable.
2. Use parentheses `()` if the function takes more than one parameter.
3. Use braces `{}` only when you need multiple lines or a block of code.
4. If the function only returns one expression, you can omit the braces and return automatically.
5. Arrow functions work especially well with array methods.

### Example

```javascript
const numbers = [10, 20, 30];

const total = numbers.reduce((sum, number) => sum + number, 0);

console.log(total); // 60
```

---

### Pair Practice

Rewrite these regular functions as arrow functions:

```javascript
function multiply(a, b) {
  return a * b;
}
```

```javascript
function isAdult(age) {
  return age >= 18;
}
```

Expected answer:

// write code here

---

## Common Mistakes to Watch For

- Forgetting to use parentheses around multiple parameters
- Writing too much code when a simple arrow function would work
- Mixing up `map()` and `filter()`
- Thinking `map()` changes the original array (it does not)
- Using an arrow function when `this` is needed

---

## Homework Available (if wanted to complete)

1. Rewrite 5 regular functions as arrow functions.
2. Practice using `map()` with 3 different arrays.
3. Use `filter()` to select only values that match a condition.
4. Open the files in the `arrow functions` folder and describe what each one is doing.
5. Explain in your own words why arrow functions are useful in real JavaScript apps.

---

## Final Takeaway

Arrow functions are an essential part of modern JavaScript. They make your code cleaner and easier to understand, especially when working with arrays, callbacks, and simple logic.

The important thing is not just writing the syntax correctly. It is learning when to use arrow functions and when to choose a regular function instead.

That understanding is what turns syntax into real problem-solving skill.

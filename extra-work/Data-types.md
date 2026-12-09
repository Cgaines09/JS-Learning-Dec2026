## Data Types in JavaScript
JavaScript has several data types, which can be categorized into two main groups: primitive types and objects.
### Primitive Types
1. **Number**: Represents both integer and floating-point numbers.
   ```javascript
   let age = 25;
   let price = 19.99;
   ```
2. **String**: Represents a sequence of characters.
   ```javascript
   let name = "John";
   let greeting = 'Hello, world!';
   ```
3. **Boolean**: Represents a logical entity and can have two values: `true` or `false`.
   ```javascript
   let isStudent = true;
   let hasLicense = false;
   ```
4. **Undefined**: A variable that has been declared but not assigned a value.
   ```javascript
   let x;
   console.log(x); // undefined
   ```
5. **Null**: Represents the intentional absence of any object value.
   ```javascript
   let y = null;
   ```
6. **Symbol**: A unique and immutable primitive value, often used as object property keys.
   ```javascript
   let sym = Symbol('description');
   ```
7. **BigInt**: Represents integers with arbitrary precision.
   ```javascript
   let bigNumber = 1234567890123456789012345678901234567890n;
   ```
### Objects
Objects are collections of key-value pairs. They can store multiple values and more complex data structures.
   ```javascript
   let person = {
       name: "Alice",
       age: 30,
       isStudent: false
   };
   console.log(person.name); // Alice
   ```
### Arrays
Arrays are ordered collections of values. They can store multiple values in a single variable.
   ```javascript
   let fruits = ["Apple", "Banana", "Cherry"];
   console.log(fruits[0]); // Apple
   ```

## Arithmetic Operators in JavaScript
JavaScript provides several arithmetic operators to perform mathematical operations.
1. **Addition (`+`)**
   ```javascript
   let sum = 5 + 3; // 8
   ```
2. **Subtraction (`-`)**
   ```javascript
   let difference = 10 - 4; // 6
   ```
3. **Multiplication (`*`)**
   ```javascript
   let product = 6 * 7; // 42
   ```
4. **Division (`/`)**
   ```javascript
   let quotient = 20 / 5; // 4
   ```
5. **Modulus (`%`)**
   ```javascript
   let remainder = 10 % 3; // 1
   ```
6. **Exponentiation (`**`)**
   ```javascript
   let power = 2 ** 3; // 8
   ```
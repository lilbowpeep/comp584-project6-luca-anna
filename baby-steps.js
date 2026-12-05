// Exercise 2 BABY STEPS
// Adds up every number typed after the file name and prints the total
// Source https://nodejs.org/api/process.html#processargv

// process.argv is an array of everything typed on the command line
// For node baby-steps.js 1 2 3 the array is [node path] [file path] then 1 2 3
// The first two spots are always node and the file so the numbers start at index 2

let sum = 0;

for (let i = 2; i < process.argv.length; i++) {
  // Everything in argv comes in as a string so '1' + '2' would give '12'
  // Number() turns the string into a real number so the math works
  sum += Number(process.argv[i]);
}

console.log(sum);

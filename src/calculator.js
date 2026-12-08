#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
const operations = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => left / right,
};

function calculate(left, operator, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError("Both operands must be valid finite numbers.");
  }

  if (!Object.hasOwn(operations, operator)) {
    throw new Error(`Unsupported operation: ${operator}`);
  }

  if (operator === "/" && right === 0) {
    throw new RangeError("Division by zero is not allowed.");
  }

  return operations[operator](left, right);
}

function main() {
  const [leftInput, operator, rightInput, ...extraArgs] = process.argv.slice(2);

  if (!leftInput || !operator || !rightInput || extraArgs.length > 0) {
    console.error("Usage: node src/calculator.js <number> <+|-|*|/> <number>");
    process.exitCode = 1;
    return;
  }

  try {
    console.log(calculate(Number(leftInput), operator, Number(rightInput)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main();
}

module.exports = { calculate };

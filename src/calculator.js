#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*), division (/),
// modulo (%), exponentiation (^ or **), and square root (sqrt or √).
const operations = {
  "+": (left, right) => left + right,
  "-": (left, right) => left - right,
  "*": (left, right) => left * right,
  "/": (left, right) => left / right,
  "%": (left, right) => left % right,
  "^": (left, right) => left ** right,
  "**": (left, right) => left ** right,
};

function calculate(left, operator, right) {
  if (!Number.isFinite(left)) {
    throw new TypeError("Both operands must be valid finite numbers.");
  }

  if (operator === "sqrt" || operator === "√") {
    if (right !== undefined) {
      throw new TypeError("Square root accepts one operand.");
    }
    if (left < 0) {
      throw new RangeError("Square root of a negative number is not allowed.");
    }
    return Math.sqrt(left);
  }

  if (!Number.isFinite(right)) {
    throw new TypeError("Both operands must be valid finite numbers.");
  }

  if (!Object.hasOwn(operations, operator)) {
    throw new Error(`Unsupported operation: ${operator}`);
  }

  if ((operator === "/" || operator === "%") && right === 0) {
    throw new RangeError(
      operator === "/" ? "Division by zero is not allowed." : "Modulo by zero is not allowed.",
    );
  }

  return operations[operator](left, right);
}

function main() {
  const [leftInput, operator, rightInput, ...extraArgs] = process.argv.slice(2);
  const isSquareRoot = operator === "sqrt" || operator === "√";

  if (
    !leftInput ||
    !operator ||
    extraArgs.length > 0 ||
    (isSquareRoot ? rightInput !== undefined : !rightInput)
  ) {
    console.error(
      "Usage: node src/calculator.js <number> <+|-|*|/|%|^|**> <number>\n" +
        "       node src/calculator.js <number> <sqrt|√>",
    );
    process.exitCode = 1;
    return;
  }

  try {
    const right = isSquareRoot ? undefined : Number(rightInput);
    console.log(calculate(Number(leftInput), operator, right));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  main();
}

module.exports = { calculate };

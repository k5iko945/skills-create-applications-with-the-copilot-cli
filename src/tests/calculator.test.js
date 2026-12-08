const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { describe, it } = require("node:test");
const { calculate } = require("../calculator");

describe("calculate", () => {
  it("adds the example operands", () => {
    assert.equal(calculate(2, "+", 3), 5);
  });

  it("subtracts the example operands", () => {
    assert.equal(calculate(10, "-", 4), 6);
  });

  it("multiplies the example operands", () => {
    assert.equal(calculate(45, "*", 2), 90);
  });

  it("divides the example operands", () => {
    assert.equal(calculate(20, "/", 5), 4);
  });

  it("calculates modulo with the example operands", () => {
    assert.equal(calculate(5, "%", 2), 1);
  });

  it("raises a number to a power using both supported operators", () => {
    assert.equal(calculate(2, "^", 3), 8);
    assert.equal(calculate(2, "**", 3), 8);
    assert.equal(calculate(2, "^", 0), 1);
    assert.equal(calculate(2, "^", -2), 0.25);
  });

  it("calculates the square root with the example operand", () => {
    assert.equal(calculate(16, "√"), 4);
    assert.equal(calculate(16, "sqrt"), 4);
    assert.equal(calculate(0, "sqrt"), 0);
  });

  it("supports decimal and negative operands", () => {
    assert.equal(calculate(-2.5, "+", 1), -1.5);
    assert.equal(calculate(-3, "*", -2), 6);
  });

  it("rejects division by zero", () => {
    assert.throws(() => calculate(20, "/", 0), {
      name: "RangeError",
      message: "Division by zero is not allowed.",
    });
  });

  it("rejects modulo by zero", () => {
    assert.throws(() => calculate(5, "%", 0), {
      name: "RangeError",
      message: "Modulo by zero is not allowed.",
    });
  });

  it("rejects square roots of negative numbers", () => {
    assert.throws(() => calculate(-1, "sqrt"), {
      name: "RangeError",
      message: "Square root of a negative number is not allowed.",
    });
  });

  it("rejects a second operand for square root", () => {
    assert.throws(() => calculate(16, "sqrt", 2), {
      name: "TypeError",
      message: "Square root accepts one operand.",
    });
  });

  it("rejects non-finite operands", () => {
    assert.throws(() => calculate(Number.NaN, "+", 1), {
      name: "TypeError",
      message: "Both operands must be valid finite numbers.",
    });
    assert.throws(() => calculate(1, "+", Number.POSITIVE_INFINITY), TypeError);
  });

  it("rejects unsupported operators", () => {
    assert.throws(() => calculate(1, "?", 2), {
      name: "Error",
      message: "Unsupported operation: ?",
    });
  });
});

describe("calculator CLI", () => {
  it("prints a result for valid input", () => {
    const result = spawnSync(
      process.execPath,
      ["src/calculator.js", "2", "+", "3"],
      { encoding: "utf8" },
    );

    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), "5");
    assert.equal(result.stderr, "");
  });

  it("prints results for the extended-operation examples", () => {
    for (const [args, expected] of [
      [["5", "%", "2"], "1"],
      [["2", "^", "3"], "8"],
      [["16", "√"], "4"],
    ]) {
      const result = spawnSync(process.execPath, ["src/calculator.js", ...args], {
        encoding: "utf8",
      });

      assert.equal(result.status, 0, result.stderr);
      assert.equal(result.stdout.trim(), expected);
    }
  });

  it("fails when the CLI receives a negative square root", () => {
    const result = spawnSync(process.execPath, ["src/calculator.js", "-1", "sqrt"], {
      encoding: "utf8",
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /negative number/);
  });

  it("prints usage and fails when arguments are missing", () => {
    const result = spawnSync(process.execPath, ["src/calculator.js", "2", "+"], {
      encoding: "utf8",
    });

    assert.equal(result.status, 1);
    assert.match(result.stderr, /Usage:/);
  });
});

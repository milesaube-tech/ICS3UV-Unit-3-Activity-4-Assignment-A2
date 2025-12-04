/**
 * @author Miles Aube
 * @version 1.0.0
 * @date 2025-12-04
 * @fileoverview Checks if a contestant qualifies for the pie-eating contest based on weight.
 */

// constants
const MIN_WEIGHT: number = 77.0;
const MAX_WEIGHT: number = 105.0;

// variables
let weightString: string = "";
let weight: number = 0;

// input
weightString = prompt("Enter your weight in kilograms: ") || "0";
weight = parseFloat(weightString);

// processing + output
if (weight >= MIN_WEIGHT && weight <= MAX_WEIGHT) {
  console.log("You are allowed in the contest.");
} else {
  console.log("You are not allowed in the contest.");
}

console.log("\nDone.");
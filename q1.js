// 1. Calculate the sum of all numbers in an array (using a loop)

function sumArray(array) {
	let sum = 0;
	array.forEach((num) => {
		sum += num;
	});
	return sum;
}

// Test for sum array
let testArray = [1, 2, 3, 4, 5]; // 15

// TODO: display the sum of the array in the console
console.log("q1:", sumArray(testArray));

// Export the result
export const result1 = sumArray(testArray);

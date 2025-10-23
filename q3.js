// 3. Remove duplicates from an array (using a loop). FYI: array.includes(element) checks if an element is in an array
function removeDuplicates(array) {
	const unique = [];
	array.forEach((num) => {
		if (!unique.includes(num)) {
			unique.push(num);
		}
	});
	return unique;
}

// Test for remove duplicates
let testArray3 = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5]; // [1, 2, 3, 4, 5]

// TODO: display the array with duplicates removed in the console
console.log("q3:", removeDuplicates(testArray3));

export const result3 = removeDuplicates(testArray3);

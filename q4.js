/* 4. Write a program that checks if a given string is a palindrome (using a loop).
A palindrome is a word, number, or other sequence of characters that reads the same forward and backward (assume there will be no spaces, tabs or punctuation).
*/

function checkPalindrome(textInput) {
	// Store the reversed version of the string in a variable
	let reversed = "";

	// Iterate over the original string and add to reversed
	for (let i = textInput.length - 1; i >= 0; i--) {
		reversed += textInput[i];
	}

	// Return if the word is a palindrome
	return reversed === textInput;
}

// Test for palindrome

let testString = "racecar"; // true
let testString2 = "hello"; // false

// TODO: display the result of the test strings in the console
console.log("q4:", checkPalindrome(testString), checkPalindrome(testString2));

export const result4 = [
	checkPalindrome(testString),
	checkPalindrome(testString2),
];

// 1. Function: calculateTax
// Calculates a 10% tax on a given amount
function calculateTax(amount) {
  return amount * 0.10;
}

// 2. Function: convertToUpperCase
// Converts a string to all uppercase letters
function convertToUpperCase(text) {
  return text.toUpperCase();
}

// 3. Function: findMaximum
// Compares two numbers and returns the larger one
function findMaximum(num1, num2) {
  if (num1 > num2) {
    return num1;
  } else {
    return num2;
  }
}

// 4. Function: isPalindrome
// Checks if a word is the same forward and backward
function isPalindrome(word) {
  // Convert to lowercase to ensure the check is case-insensitive
  let cleanWord = word.toLowerCase();
  
  // Split the word into letters, reverse them, and join them back together
  let reversedWord = cleanWord.split('').reverse().join('');
  
  return cleanWord === reversedWord;
}

// 5. Function: calculateDiscountedPrice
// Calculates the final price after a percentage discount is applied
function calculateDiscountedPrice(originalPrice, discountPercentage) {
  // Step 1: Find the discount amount (e.g., 100 * 0.20 = 20)
  let discountAmount = originalPrice * (discountPercentage / 100);
  
  // Step 2: Subtract the discount from the original price (e.g., 100 - 20 = 80)
  return originalPrice - discountAmount;
}

// Example usage:
console.log(calculateDiscountedPrice(100, 20)); // Output: 80


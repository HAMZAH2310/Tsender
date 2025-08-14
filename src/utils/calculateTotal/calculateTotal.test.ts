// __tests__/calculateTotal.test.ts

// Import testing utilities from vitest
import { describe, it, expect } from 'vitest';

// Import the function to be tested
// This assumes your function is in a file named 'calculateTotal.ts' in the parent directory.
import { calculateTotal } from './calculateTotal';

// Test suite for the calculateTotal function
describe('calculateTotal', () => {

  //Test case for new lines
  it('should work with newlines', () => {
    expect(calculateTotal('100\n200')).toBe(300);
    expect(calculateTotal('100\n200\n300')).toBe(600);
  })

  // Test case for mixed delimiters
  it('should handle mixed delimiters', () =>{
    expect(calculateTotal('1, 2\n3 4')).toBe(10);
    expect(calculateTotal('1.5\n2.5,3.5')).toBe(7.5);
    expect(calculateTotal('200,,300\n\n400')).toBe(900);
  })

  // Test case for a simple string of space-separated integers
  it('should sum up numbers separated by spaces', () => {
    expect(calculateTotal('1 2 3')).toBe(6);
  });

  // Test case for numbers separated by commas
  it('should sum up numbers separated by commas', () => {
    expect(calculateTotal('10,20,30')).toBe(60);
  });

  // Test case for a mix of space and comma separators
  it('should handle a mix of space and comma separators', () => {
    expect(calculateTotal('1, 5 10, 20')).toBe(36);
  });

  // Test case for floating-point numbers
  it('should correctly handle floating-point numbers', () => {
    expect(calculateTotal('1.5, 2.5 3.0')).toBe(7.0);
  });

  // Test case for negative numbers
  it('should correctly handle negative numbers', () => {
    expect(calculateTotal('-10, 5, -2.5')).toBe(-7.5);
  });

  // Test case for strings with non-numeric text, which should be ignored
  it('should ignore non-numeric parts of the string', () => {
    expect(calculateTotal('1 apple 2 oranges 3 bananas')).toBe(6);
  });

  // Test case for an empty string input
  it('should return 0 for an empty string', () => {
    expect(calculateTotal('')).toBe(0);
  });

  // Test case for a string containing only whitespace
  it('should return 0 for a string with only whitespace', () => {
    expect(calculateTotal('   ')).toBe(0);
  });

  // Test case for a string with extra whitespace and multiple commas
  it('should handle irregular spacing and extra commas', () => {
    expect(calculateTotal('  5,,  10 ,20 ')).toBe(35);
  });

  // Test case for a string with no valid numbers
  it('should return 0 when no valid numbers are present', () => {
    expect(calculateTotal('one two three')).toBe(0);
  });

  // Test case for a string starting or ending with a separator
  it('should handle strings that start or end with a separator', () => {
    expect(calculateTotal(',10, 20 ')).toBe(30);
    expect(calculateTotal('10, 20,')).toBe(30);
  });
});

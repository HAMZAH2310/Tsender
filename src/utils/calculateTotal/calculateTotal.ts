export function calculateTotal(input: string): number {
  const parts = input.split(/[\s,]+/).filter(part => part.trim()!== '');
  return parts.reduce((sum, part) => {
    const num = parseFloat(part);
    return isNaN(num) ? sum: sum + num;
  }, 0);
}
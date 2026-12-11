const pascal = function(n) {
  if (n === 1) return [1];

  const prev = pascal(n - 1);
  const padded = [0, ...prev, 0];
  const result = [];

  for (let i = 0; i <= prev.length; i++) {
    const sum = padded[i] + padded[i + 1];
    result.push(sum);
  }
  return result;
};

// Do not edit below this line
module.exports = pascal;

const totalIntegers = function (obj) {
  let total = 0;

  if (typeof obj !== "object") return;

  const values = Object.values(obj);

  for (const v of values) {
    if (Number.isInteger(v)) {
      total++;
    } else if (typeof v === "object" && v !== null) {
      total += totalIntegers(v);
    }
  }
  return total;
};

// Do not edit below this line
module.exports = totalIntegers;

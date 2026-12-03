function isPrime(num) {
  // الأعداد الأصغر من 2 ليست أولية
  if (typeof num !== 'number' || !Number.isInteger(num) || num < 2) {
    return false;
  }

  // 2 هو العدد الأولي الزوجي الوحيد
  if (num === 2) return true;

  // الأعداد الزوجية > 2 ليست أولية
  if (num % 2 === 0) return false;

  // تحقق من القواسم الفردية حتى الجذر التربيعي
  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) return false;
  }

  return true;
}

module.exports = { isPrime };
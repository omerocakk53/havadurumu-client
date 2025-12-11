export const pseudoRandom = (seed) => {
  let value = 0;
  for (let i = 0; i < seed.length; i++) value += seed.charCodeAt(i);
  const x = Math.sin(value) * 10000;
  return x - Math.floor(x);
};

export const calculateCenter = (path) => {
  if (!path) return { x: 0, y: 0 };
  const numbers = path.match(/-?[\d.]+/g)?.map(Number) || [];
  if (numbers.length === 0) return { x: 0, y: 0 };

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (let i = 0; i < numbers.length; i += 2) {
    const x = numbers[i];
    const y = numbers[i + 1];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  return { x: minX + (maxX - minX) / 2, y: minY + (maxY - minY) / 2 };
};
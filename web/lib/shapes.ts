// Bentuk bintang bergerigi untuk foto "stiker".
export function burst(points = 14, inner = 0.84) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = (Math.PI * i) / points - Math.PI / 2;
    const r = i % 2 ? inner : 1;
    pts.push(`${(50 + Math.cos(a) * 50 * r).toFixed(1)}% ${(50 + Math.sin(a) * 50 * r).toFixed(1)}%`);
  }
  return `polygon(${pts.join(",")})`;
}

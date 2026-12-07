// Lambert conformal conic shared by the build step and the page.
export const PROJ_SRC = `
const D = Math.PI / 180;
const P1 = 30 * D, P2 = 55 * D, LAT0 = 42 * D, LON0 = 70;
const N = Math.log(Math.cos(P1) / Math.cos(P2)) / Math.log(Math.tan(Math.PI / 4 + P2 / 2) / Math.tan(Math.PI / 4 + P1 / 2));
const F = Math.cos(P1) * Math.pow(Math.tan(Math.PI / 4 + P1 / 2), N) / N;
const RHO0 = F / Math.pow(Math.tan(Math.PI / 4 + LAT0 / 2), N);
function rawProj(lon, lat) {
  const rho = F / Math.pow(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, lat)) * D / 2), N);
  const t = N * (lon - LON0) * D;
  return [rho * Math.sin(t), RHO0 - rho * Math.cos(t)];
}
`;
const f = new Function(PROJ_SRC + "return rawProj;");
export const rawProj = f();

export const W = 1000;
// fit lon [-6,142] lat [17,61]
export function fit() {
  let xs = [], ys = [];
  for (let lon = -2; lon <= 134; lon += 1) for (const lat of [18, 60]) { const [x, y] = rawProj(lon, lat); xs.push(x); ys.push(y); }
  for (let lat = 18; lat <= 60; lat += 1) for (const lon of [-2, 134]) { const [x, y] = rawProj(lon, lat); xs.push(x); ys.push(y); }
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const S = W / (maxx - minx);
  const H = Math.round((maxy - miny) * S);
  return { S, TX: -minx * S, TY: maxy * S, H };
}

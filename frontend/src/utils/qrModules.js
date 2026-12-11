import QRCode from 'qrcode';

const ERROR_CORRECTION_LEVEL = 'M'; // no logo on top of the code, so M is enough

// Import this file only with a dynamic import(): it pulls in the qrcode package.
// Returns the side length in modules and one SVG path (one unit per module) of the dark ones.
export function createQrModules(text) {
  const { modules } = QRCode.create(text, { errorCorrectionLevel: ERROR_CORRECTION_LEVEL });
  const { size, data } = modules;
  let path = '';

  for (let row = 0; row < size; row += 1) {
    let column = 0;
    while (column < size) {
      let run = 0;
      while (column + run < size && data[row * size + column + run]) run += 1;
      if (run > 0) path += `M${column} ${row}h${run}v1h-${run}z`;
      column += run || 1;
    }
  }

  return { size, path };
}

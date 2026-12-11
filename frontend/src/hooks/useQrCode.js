import { useEffect, useState } from 'react';
import { QR_ERROR_CORRECTION } from '../config/qr.js';

const INITIAL_STATE = { code: null, hasFailed: false };

// code: { size, path }, or null while the generator loads (a separate file, see qrModules.js).
export function useQrCode(text, errorCorrectionLevel = QR_ERROR_CORRECTION.plain) {
  const [state, setState] = useState(INITIAL_STATE);

  useEffect(() => {
    let isActive = true;

    import('../utils/qrModules.js')
      .then(({ createQrModules }) => {
        const code = createQrModules(text, errorCorrectionLevel);
        if (isActive) setState({ code, hasFailed: false });
      })
      .catch(() => {
        if (isActive) setState({ code: null, hasFailed: true });
      });

    return () => {
      isActive = false;
    };
  }, [text, errorCorrectionLevel]);

  return state;
}

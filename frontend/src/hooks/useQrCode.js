import { useEffect, useState } from 'react';

const INITIAL_STATE = { code: null, hasFailed: false };

// code: { size, path }, or null while the generator loads (a separate file, see qrModules.js).
export function useQrCode(text) {
  const [state, setState] = useState(INITIAL_STATE);

  useEffect(() => {
    let isActive = true;

    import('../utils/qrModules.js')
      .then(({ createQrModules }) => {
        if (isActive) setState({ code: createQrModules(text), hasFailed: false });
      })
      .catch(() => {
        if (isActive) setState({ code: null, hasFailed: true });
      });

    return () => {
      isActive = false;
    };
  }, [text]);

  return state;
}
